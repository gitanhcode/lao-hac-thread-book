# Lão Hạc — Nam Cao (1943) | Remotion Thread-Book Video

Video dọc **1080×1920**, **30fps**, dài **72.15 giây**, giới thiệu truyện ngắn *Lão Hạc* của nhà văn Nam Cao (1943) theo phong cách sách thủ công 2D (`thread-book`).

> Tải trực tiếp file video đã xuất (`video.mp4`, ~20.2 MB) tại mục **Releases** của repository này.

## Điểm nổi bật
- **Phong cách `thread-book`:** lớp giấy/vải nỉ có vân chất liệu (`feTurbulence` + linen weave), bóng đổ mềm, đường chỉ khâu viền, lá rơi và một **sợi chỉ đỏ** chạy xuyên 7 cảnh để nối chuyển cảnh.
- **Chuyển màu theo cảm xúc:** vàng kem mùa thu (Cảnh 1–3) → xám nâu bi kịch (Cảnh 4–6) → xanh đêm lắng đọng (Cảnh 7).
- **Nhân vật SVG/React nhất quán:** Lão Hạc (khăn đỏ sẫm, râu bạc, áo nâu), cậu Vàng, con trai (tay nải đi đồn điền cao su), ông giáo (kính tròn, áo dài xanh), Binh Tư (tóc dựng, ria mép, gói bả chó).
- **Chữ & phụ đề tiếng Việt:** font `Lora` & `Be Vietnam Pro`, nhãn nhỏ `"Lão Hạc - Nam Cao"` góc trái, thẻ tiêu đề ngắn phía trên, hộp phụ đề trắng phía dưới tô đỏ **đúng 1 từ đang đọc** theo mốc `WordBoundary` từ `edge-tts`.
- **Âm thanh:** giọng đọc `edge-tts` (`vi-VN-NamMinhNeural`) và nhạc nền piano/pad mộc không bản quyền tự tổng hợp kèm tiếng lật giấy nhẹ giữa các cảnh.

## Chạy lại cục bộ
```bash
npm install
# (Tùy chọn) tạo lại giọng đọc & nhạc nền
python3 scripts/generate_audio.py
python3 scripts/generate_bgm.py

# Render các khung xem trước
node scripts/render_previews.mjs

# Xuất video
npx remotion render LaoHac out/video.mp4
```
