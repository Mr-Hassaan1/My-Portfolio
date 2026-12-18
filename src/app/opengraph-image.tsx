import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt =
  'Muhammad Hassaan Tahir - MERN Stack Developer portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          display: 'flex',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          backgroundColor: '#09090d',
          color: '#f4f4f5',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(circle at 76% 48%, rgba(139, 92, 246, 0.22), transparent 38%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 96,
            right: 90,
            display: 'flex',
            width: 420,
            height: 420,
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(167, 139, 250, 0.36)',
            borderRadius: '50%',
            transform: 'rotate(-18deg)',
          }}
        >
          <div
            style={{
              display: 'flex',
              width: 300,
              height: 300,
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(236, 72, 153, 0.4)',
              borderRadius: '50%',
              transform: 'rotate(36deg)',
            }}
          >
            <span
              style={{
                display: 'flex',
                width: 116,
                height: 116,
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(196, 181, 253, 0.42)',
                borderRadius: '50%',
                background: 'linear-gradient(145deg, #392456, #14101c)',
                boxShadow: '0 0 42px rgba(139, 92, 246, 0.3)',
                color: '#f5f3ff',
                fontSize: 32,
                fontWeight: 700,
              }}
            >
              MHT
            </span>
          </div>
        </div>
        <div
          style={{
            position: 'relative',
            display: 'flex',
            width: '100%',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '72px 80px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              color: '#c4b5fd',
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                display: 'flex',
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: '#34d399',
              }}
            />
            Portfolio
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              marginTop: 24,
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: '-0.055em',
              lineHeight: 1.02,
            }}
          >
            <span>MERN Stack</span>
            <span style={{ color: '#c084fc' }}>Developer</span>
          </div>
          <p
            style={{
              maxWidth: 620,
              marginTop: 24,
              color: '#a1a1aa',
              fontSize: 22,
            }}
          >
            Full-stack web applications, from data to interface.
          </p>
          <p
            style={{
              marginTop: 38,
              color: '#e4e4e7',
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: '0.04em',
            }}
          >
            MUHAMMAD HASSAAN TAHIR
          </p>
        </div>
      </div>
    ),
    { ...size },
  );
}
