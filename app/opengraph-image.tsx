import { ImageResponse } from 'next/og';
import { brand } from '@/constants/site';

export const runtime = 'edge';
export const alt = `${brand.name} editorial homepage preview`;
export const size = {
  width: 1200,
  height: 630
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#fff',
          color: '#111',
          padding: 64,
          fontFamily: 'Georgia'
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8 }}>{brand.name}</div>
        <div>
          <div style={{ fontSize: 112, lineHeight: 0.9 }}>Fall Nocturne</div>
          <div style={{ marginTop: 24, fontSize: 24, color: '#5F5F5F', fontFamily: 'Arial' }}>
            Luxury ecommerce homepage concept
          </div>
        </div>
      </div>
    ),
    size
  );
}
