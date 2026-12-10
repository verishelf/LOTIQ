import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'LOTIQ — dealership operations intelligence field guides';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 76,
        color: '#f4f7fb',
        background: 'linear-gradient(135deg, #071421 0%, #0d2740 58%, #143454 100%)',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
          <div style={{ width: 17, height: 34, borderRadius: 8, background: '#54a8ff' }} />
          <span style={{ fontSize: 31, fontWeight: 800, letterSpacing: 3 }}>LOTIQ</span>
        </div>
        <span style={{ fontSize: 17, letterSpacing: 2, color: '#aac1d9' }}>DEALERSHIP FIELD GUIDES</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 900 }}>
        <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.12 }}>
          Clarity for the work behind dealership performance.
        </div>
        <div style={{ marginTop: 28, fontSize: 25, color: '#bfd0e0' }}>
          Inventory · Recon · Service · Fixed Operations
        </div>
      </div>
      <div style={{ width: '100%', height: 5, borderRadius: 3, background: 'linear-gradient(90deg, #54a8ff, #75dbcd)' }} />
    </div>,
    { ...size },
  );
}
