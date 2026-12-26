import asyncio
import json
import os
import subprocess
import sys
from pathlib import Path

import edge_tts

VOICE = "vi-VN-NamMinhNeural"
RATE = "-6%"
PITCH = "-1Hz"

ROOT = Path("/home/antigravity/lao-hac-video")
AUDIO_DIR = ROOT / "public" / "audio"
OUT_TIMINGS = ROOT / "src" / "data" / "timings.json"
OUT_NARRATION = ROOT / "public" / "narration.wav"

# Each scene has:
# - id, titleCard, palette ("autumn" | "tragedy" | "night")
# - tts: exact text fed to edge-tts
# - display_map: optional list of (spoken_phrase_tokens, display_token) to collapse spoken numbers
# - pause_before_s, pause_after_s (breathing room for thread-book transitions)
SCENES = [
    {
        "id": 1,
        "key": "hook",
        "titleCard": "VÌ SAO?",
        "palette": "autumn",
        "tts": "Một ông lão ngày ăn củ chuối, sung luộc, dù cất sẵn ba mươi đồng bạc và ba sào vườn. Vì sao ông lại tự đày mình đến thế?",
        "display_map": [],
        "pause_before_s": 0.45,
        "pause_after_s": 0.55,
    },
    {
        "id": 2,
        "key": "cover",
        "titleCard": "NAM CAO · 1943",
        "palette": "autumn",
        "tts": "Đó là Lão Hạc, truyện ngắn ám ảnh của nhà văn Nam Cao, ra đời năm một nghìn chín trăm bốn mươi ba.",
        "display_map": [
            (["một", "nghìn", "chín", "trăm", "bốn", "mươi", "ba."], "1943."),
            (["một", "nghìn", "chín", "trăm", "bốn", "mươi", "ba"], "1943"),
        ],
        "pause_before_s": 0.25,
        "pause_after_s": 0.65,
    },
    {
        "id": 3,
        "key": "son",
        "titleCard": "ĐỒN ĐIỀN CAO SU",
        "palette": "autumn",
        "tts": "Lão nghèo đến mức con trai không đủ tiền cưới vợ, đành phẫn chí bỏ làng đi làm phu đồn điền cao su, biệt tăm suốt mấy năm.",
        "display_map": [],
        "pause_before_s": 0.25,
        "pause_after_s": 0.60,
    },
    {
        "id": 4,
        "key": "cau_vang",
        "titleCard": "BÁN CẬU VÀNG",
        "palette": "tragedy",
        "tts": "Ở nhà, chỉ còn cậu Vàng bầu bạn. Tới khi cạn đường sống, lão buộc phải bán nó. Chiều hôm ấy, ông lão râu bạc ngồi bên ông giáo, khóc hu hu như một đứa trẻ.",
        "display_map": [],
        "pause_before_s": 0.25,
        "pause_after_s": 0.65,
    },
    {
        "id": 5,
        "key": "entrust",
        "titleCard": "LỜI GỬI GẮM",
        "palette": "tragedy",
        "tts": "Rồi lão mang gửi ông giáo văn tự ba sào vườn để dành cho con trai, cùng ba mươi đồng bạc nhờ hàng xóm lo hộ ma chay.",
        "display_map": [],
        "pause_before_s": 0.25,
        "pause_after_s": 0.60,
    },
    {
        "id": 6,
        "key": "twist",
        "titleCard": "SỰ THẬT CUỐI CÙNG",
        "palette": "tragedy",
        "tts": "Ngỡ tưởng lão thay lòng khi Binh Tư kể lão xin bả chó. Nhưng sự thật lại đau thắt: lão dùng chính thứ ấy để ra đi, giữ trọn mảnh vườn nguyên vẹn cho con và giữ sạch lòng tự trọng.",
        "display_map": [],
        "pause_before_s": 0.30,
        "pause_after_s": 0.75,
    },
    {
        "id": 7,
        "key": "ending",
        "titleCard": "LÃO HẠC · 1943",
        "palette": "night",
        "tts": "Nếu là người con trở về, bạn sẽ nhận mảnh vườn này thế nào? Hãy đọc lại Lão Hạc của Nam Cao.",
        "display_map": [],
        "pause_before_s": 0.35,
        "pause_after_s": 2.20,
    },
]


def probe_duration_ms(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out) * 1000.0


def norm_tok(t: str) -> str:
    return t.strip().lower().strip(".,!?:;\"'—–()")


def merge_punctuation(tts_text: str, words: list[dict]) -> list[dict]:
    """Restore trailing punctuation from tts_text onto word-boundary tokens."""
    # edge-tts WordBoundary emits bare words without punctuation.
    raw_tokens = tts_text.replace("—", " ").split()
    raw_tokens = [t for t in raw_tokens if t.strip()]
    out = []
    ri = 0
    for w in words:
        wt = w["text"]
        wn = norm_tok(wt)
        matched = wt
        for look in range(ri, min(ri + 4, len(raw_tokens))):
            rn = norm_tok(raw_tokens[look])
            if rn == wn:
                matched = raw_tokens[look]
                ri = look + 1
                break
        out.append(
            {
                "text": matched,
                "startMs": w["startMs"],
                "endMs": w["endMs"],
            }
        )
    return out


def apply_display_map(words: list[dict], display_map: list) -> list[dict]:
    if not display_map:
        return words
    result = []
    i = 0
    while i < len(words):
        replaced = False
        for seq, disp in display_map:
            n = len(seq)
            if i + n <= len(words):
                cand = [norm_tok(words[i + k]["text"]) for k in range(n)]
                target = [norm_tok(s) for s in seq]
                if cand == target:
                    result.append(
                        {
                            "text": disp,
                            "startMs": words[i]["startMs"],
                            "endMs": words[i + n - 1]["endMs"],
                        }
                    )
                    i += n
                    replaced = True
                    break
        if not replaced:
            result.append(words[i])
            i += 1
    return result


async def synth_scene(scene: dict) -> tuple[Path, list[dict], float]:
    out_mp3 = AUDIO_DIR / f"scene_{scene['id']}.mp3"
    out_words = AUDIO_DIR / f"scene_{scene['id']}.words.json"

    if out_mp3.exists() and out_mp3.stat().st_size > 1024 and out_words.exists():
        words = json.loads(out_words.read_text(encoding="utf-8"))
        dur_ms = probe_duration_ms(out_mp3)
        print(f"  (cached scene {scene['id']})")
        return out_mp3, words, dur_ms

    kwargs = dict(text=scene["tts"], voice=VOICE, rate=RATE, pitch=PITCH)
    words = []
    last_err = None
    for attempt in range(1, 6):
        words = []
        try:
            try:
                comm = edge_tts.Communicate(**kwargs, boundary="WordBoundary")
            except TypeError:
                comm = edge_tts.Communicate(**kwargs)

            with open(out_mp3, "wb") as f:
                async for chunk in comm.stream():
                    ctype = chunk.get("type")
                    if ctype == "audio":
                        f.write(chunk["data"])
                    elif ctype == "WordBoundary":
                        start_ms = chunk["offset"] / 10000.0
                        dur_ms = chunk["duration"] / 10000.0
                        words.append(
                            {
                                "text": chunk["text"],
                                "startMs": round(start_ms, 1),
                                "endMs": round(start_ms + dur_ms, 1),
                            }
                        )
            if out_mp3.exists() and out_mp3.stat().st_size > 1024:
                last_err = None
                break
        except Exception as e:
            last_err = e
            wait_s = 1.8 * attempt
            print(f"  retry {attempt}/5 for scene {scene['id']} after error: {e} (waiting {wait_s:.1f}s)", file=sys.stderr)
            await asyncio.sleep(wait_s)

    if last_err is not None:
        raise last_err

    await asyncio.sleep(1.2)
    dur_ms = probe_duration_ms(out_mp3)
    if not words:
        print(f"WARN: no WordBoundary events for scene {scene['id']}, using even fallback", file=sys.stderr)
        tokens = scene["tts"].split()
        step = dur_ms / max(len(tokens), 1)
        words = [
            {
                "text": t,
                "startMs": round(i * step, 1),
                "endMs": round((i + 1) * step, 1),
            }
            for i, t in enumerate(tokens)
        ]
    else:
        words = merge_punctuation(scene["tts"], words)

    words = apply_display_map(words, scene.get("display_map", []))
    out_words.write_text(json.dumps(words, ensure_ascii=False, indent=2), encoding="utf-8")
    return out_mp3, words, dur_ms


def build_chunks(words: list[dict], max_words: int = 10) -> list[dict]:
    """Group words into readable subtitle chunks respecting sentence/clause punctuation."""
    chunks = []
    cur = []
    for idx, w in enumerate(words):
        cur.append(w)
        txt = w["text"]
        is_hard_break = txt.endswith((".", "?", "!", ":"))
        is_soft_break = txt.endswith(",") and len(cur) >= 5
        if is_hard_break or is_soft_break or len(cur) >= max_words:
            chunks.append(
                {
                    "startMs": cur[0]["startMs"],
                    "endMs": cur[-1]["endMs"],
                    "words": cur,
                }
            )
            cur = []
    if cur:
        # Merge tiny trailing 1-2 word orphan chunk into previous if reasonable
        if chunks and len(cur) <= 2 and len(chunks[-1]["words"]) + len(cur) <= 12:
            chunks[-1]["words"].extend(cur)
            chunks[-1]["endMs"] = cur[-1]["endMs"]
        else:
            chunks.append(
                {
                    "startMs": cur[0]["startMs"],
                    "endMs": cur[-1]["endMs"],
                    "words": cur,
                }
            )
    return chunks


def concat_master_wav(scene_records: list[dict], total_duration_s: float):
    # Decode each mp3 to 44.1kHz stereo wav, then assemble with precise offsets using ffmpeg adelay+amix
    # Simpler and exact: build an ffmpeg filter_complex delaying each scene stream to its exact audioStartMs
    inputs = []
    filters = []
    for idx, rec in enumerate(scene_records):
        inputs.extend(["-i", str(AUDIO_DIR / f"scene_{rec['id']}.mp3")])
        delay = int(round(rec["audioStartMs"]))
        filters.append(
            f"[{idx}:a]aformat=sample_rates=44100:channel_layouts=stereo,adelay={delay}|{delay},apad=whole_dur={total_duration_s:.3f}[a{idx}]"
        )
    mix_inputs = "".join(f"[a{i}]" for i in range(len(scene_records)))
    filters.append(
        f"{mix_inputs}amix=inputs={len(scene_records)}:normalize=0:duration=longest,alimiter=limit=0.95[out]"
    )
    cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        *inputs,
        "-filter_complex",
        ";".join(filters),
        "-map",
        "[out]",
        "-t",
        f"{total_duration_s:.3f}",
        "-c:a",
        "pcm_s16le",
        str(OUT_NARRATION),
    ]
    subprocess.check_call(cmd)


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    OUT_TIMINGS.parent.mkdir(parents=True, exist_ok=True)

    cursor_ms = 0.0
    scene_records = []

    for scene in SCENES:
        print(f"Synthesizing scene {scene['id']} ({scene['key']})...")
        mp3_path, words, audio_dur_ms = await synth_scene(scene)
        scene_start_ms = cursor_ms
        audio_start_ms = cursor_ms + scene["pause_before_s"] * 1000.0
        audio_end_ms = audio_start_ms + audio_dur_ms
        scene_end_ms = audio_end_ms + scene["pause_after_s"] * 1000.0

        abs_words = [
            {
                "text": w["text"],
                "startMs": round(audio_start_ms + w["startMs"], 1),
                "endMs": round(audio_start_ms + w["endMs"], 1),
            }
            for w in words
        ]
        # Ensure strictly non-overlapping subtle continuity for clean highlight stepping
        for i in range(len(abs_words) - 1):
            if abs_words[i]["endMs"] > abs_words[i + 1]["startMs"]:
                abs_words[i]["endMs"] = abs_words[i + 1]["startMs"]

        chunks = build_chunks(abs_words, max_words=9)
        scene_records.append(
            {
                "id": scene["id"],
                "key": scene["key"],
                "titleCard": scene["titleCard"],
                "palette": scene["palette"],
                "text": scene["tts"],
                "startMs": round(scene_start_ms, 1),
                "audioStartMs": round(audio_start_ms, 1),
                "audioEndMs": round(audio_end_ms, 1),
                "endMs": round(scene_end_ms, 1),
                "audioDurationMs": round(audio_dur_ms, 1),
                "wordCount": len(abs_words),
                "words": abs_words,
                "chunks": chunks,
            }
        )
        print(
            f"  -> audio {audio_dur_ms/1000:.2f}s | scene {scene_start_ms/1000:.2f}s - {scene_end_ms/1000:.2f}s | {len(abs_words)} words | {len(chunks)} chunks"
        )
        cursor_ms = scene_end_ms

    total_s = cursor_ms / 1000.0
    print(f"Total video duration: {total_s:.2f}s ({round(total_s * 30)} frames @ 30fps)")

    concat_master_wav(scene_records, total_s)

    payload = {
        "voice": VOICE,
        "rate": RATE,
        "fps": 30,
        "totalDurationMs": round(cursor_ms, 1),
        "totalDurationS": round(total_s, 3),
        "totalFrames": int(round(total_s * 30)),
        "scenes": scene_records,
    }
    OUT_TIMINGS.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {OUT_TIMINGS} and {OUT_NARRATION}")


if __name__ == "__main__":
    asyncio.run(main())
