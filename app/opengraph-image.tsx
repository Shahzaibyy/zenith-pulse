import { ImageResponse } from 'next/og'

export const alt = 'Zenith Pulse — Software House in Pakistan'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: 'linear-gradient(135deg, #07080b 0%, #0b1a26 100%)', color: '#fff' }}>
        <div style={{ fontSize: 30, color: '#1aa7ff', letterSpacing: 6, textTransform: 'uppercase', marginBottom: 24 }}>Zenith Pulse</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, marginBottom: 28 }}>Software House in Pakistan</div>
        <div style={{ fontSize: 32, color: '#a1a1aa' }}>POS · Restaurant · Pharmacy · Hospital · Real Estate · Mart · Apps · Websites</div>
      </div>
    ),
    size,
  )
}
