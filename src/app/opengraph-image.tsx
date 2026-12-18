import { ImageResponse } from 'next/og'
import { site } from '@/data/site'

export const alt = `${site.title} — ${site.description}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          backgroundColor: '#1c1c3a',
          color: '#fbfbfb',
          fontFamily: 'sans-serif',
          border: '12px solid #05050d',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '10px 20px',
              backgroundColor: '#282850',
              border: '4px solid #05050d',
              color: '#ffd479',
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            {site.handle}
          </div>
          <div
            style={{
              display: 'flex',
              gap: '12px',
            }}
          >
            <div style={{ width: 18, height: 18, backgroundColor: '#ffd479', border: '3px solid #05050d' }} />
            <div style={{ width: 18, height: 18, backgroundColor: '#ff6b5a', border: '3px solid #05050d' }} />
            <div style={{ width: 18, height: 18, backgroundColor: '#6db3f5', border: '3px solid #05050d' }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.05,
              color: '#fbfbfb',
            }}
          >
            {site.fullName}
          </div>
          <div
            style={{
              fontSize: 32,
              lineHeight: 1.35,
              color: '#d4d4d8',
              maxWidth: '960px',
            }}
          >
            {site.description}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '4px solid #34345e',
            paddingTop: '24px',
            fontSize: 24,
            color: '#a1a1a8',
          }}
        >
          <span>{site.location}</span>
          <span style={{ color: '#ff6b5a', fontWeight: 700 }}>{site.url.replace(/^https?:\/\//, '')}</span>
        </div>
      </div>
    ),
    size
  )
}
