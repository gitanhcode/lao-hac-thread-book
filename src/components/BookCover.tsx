import React from 'react';
import { Img, staticFile } from 'remotion';
import { COLORS, FONTS } from '../theme';

interface BookCoverProps {
  width?: number;
  height?: number;
  tiltDeg?: number;
  showYearSeal?: boolean;
  nightGlow?: boolean;
}

/**
 * Vintage handmade paper-cut book cover wrapping public/cover.jpg
 * with crisp Vietnamese typography ("LÃO HẠC", "Nam Cao", "1943") overlaid
 * cleanly into the reserved upper cream space of the cover artwork.
 */
export const BookCover: React.FC<BookCoverProps> = ({
  width = 560,
  height = 840,
  tiltDeg = -1.5,
  showYearSeal = true,
  nightGlow = false,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        transform: `rotate(${tiltDeg}deg)`,
        borderRadius: '10px 18px 18px 10px',
        boxShadow: nightGlow
          ? '0 26px 70px rgba(0, 0, 0, 0.65), 0 0 42px rgba(235, 198, 130, 0.25), -10px 0 0 #B69B75, -14px 4px 0 #7E1E24'
          : '0 24px 55px rgba(34, 22, 12, 0.42), -10px 0 0 #C4AB84, -14px 4px 0 #7E1E24',
        overflow: 'visible',
      }}
    >
      {/* Book spine binding band */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: '10px 18px 18px 10px',
          overflow: 'hidden',
          backgroundColor: '#F3E6C8',
          border: '2px solid rgba(90, 62, 38, 0.28)',
        }}
      >
        <Img
          src={staticFile('cover.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* Subtle spine crease shadow */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 30,
            background:
              'linear-gradient(90deg, rgba(45,28,16,0.34) 0%, rgba(45,28,16,0.08) 65%, rgba(45,28,16,0) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Crisp Vietnamese typography in upper paper zone */}
        <div
          style={{
            position: 'absolute',
            top: '6.5%',
            left: '9%',
            right: '9%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: width * 0.031,
              fontWeight: 700,
              letterSpacing: width * 0.008,
              color: COLORS.headscarfRed,
              marginBottom: height * 0.012,
              textTransform: 'uppercase',
            }}
          >
            Truyện ngắn
          </div>
          <div
            style={{
              fontFamily: FONTS.serif,
              fontSize: width * 0.138,
              fontWeight: 700,
              lineHeight: 1.05,
              color: '#3A2316',
              letterSpacing: 1.5,
              textShadow: '0 2px 0 rgba(255,250,238,0.85)',
            }}
          >
            LÃO HẠC
          </div>
          {/* Stitched red divider line */}
          <div
            style={{
              marginTop: height * 0.018,
              marginBottom: height * 0.014,
              width: '52%',
              borderTop: '2.5px dashed #B4232C',
            }}
          />
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: width * 0.056,
              fontWeight: 600,
              color: '#5B3E2B',
              letterSpacing: 0.8,
            }}
          >
            Nam Cao
          </div>
        </div>
      </div>

      {/* Stitched paper 1943 seal */}
      {showYearSeal && (
        <div
          style={{
            position: 'absolute',
            right: -34,
            top: -28,
            width: 126,
            height: 126,
            borderRadius: '50%',
            backgroundColor: COLORS.threadRed,
            border: '4px solid #FDF6E8',
            boxShadow: '0 10px 22px rgba(45, 14, 16, 0.36)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: 'rotate(9deg)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 7,
              borderRadius: '50%',
              border: '2px dashed rgba(253, 246, 232, 0.65)',
            }}
          />
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: '#FDECD8',
              opacity: 0.9,
            }}
          >
            NĂM
          </span>
          <span
            style={{
              fontFamily: FONTS.serif,
              fontSize: 33,
              fontWeight: 700,
              color: '#FFF8ED',
              lineHeight: 1.05,
            }}
          >
            1943
          </span>
        </div>
      )}
    </div>
  );
};
