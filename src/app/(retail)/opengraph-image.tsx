import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

export const alt = 'Tuenjai Panit Group · Retail Storefront & TJ Member';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

async function loadBrandIconDataUrl(): Promise<string> {
  const iconBuffer = await readFile(
    join(process.cwd(), 'public/images/brand/tuenjai-icon.png'),
  );
  return `data:image/png;base64,${iconBuffer.toString('base64')}`;
}

export default async function OpenGraphImage() {
  const brandIconSrc = await loadBrandIconDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'linear-gradient(135deg, #025625 0%, #048B3F 52%, #024920 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top 3-Color Tuenjai Signature Ribbon */}
        <div style={{ display: 'flex', width: '100%', height: 14 }}>
          <div style={{ flex: 1, background: '#04A148' }} />
          <div style={{ width: 220, background: '#FFF08A' }} />
          <div style={{ width: 150, background: '#E61E2A' }} />
        </div>

        {/* Main Content */}
        <div
          style={{
            display: 'flex',
            flex: 1,
            padding: '54px 72px',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 48,
          }}
        >
          {/* Left Copy Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              maxWidth: 740,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255, 240, 138, 0.16)',
                  border: '1.5px solid rgba(255, 240, 138, 0.45)',
                  borderRadius: 999,
                  padding: '8px 20px',
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#FFF08A',
                  letterSpacing: 1.5,
                }}
              >
                TUENJAI PANIT GROUP
              </div>
            </div>

            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: -1.5,
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <span>Everyday Value</span>
              <span style={{ color: '#FFF08A' }}>Retail &amp; TJ Member</span>
            </div>

            <div
              style={{
                marginTop: 24,
                fontSize: 26,
                lineHeight: 1.4,
                color: 'rgba(236, 253, 245, 0.9)',
                display: 'flex',
              }}
            >
              Daily promotions, curated household essentials, and digital membership rewards across Southern Thailand.
            </div>

            {/* Verified Metric Pills */}
            <div
              style={{
                display: 'flex',
                gap: 16,
                marginTop: 34,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.24)',
                  borderRadius: 16,
                  padding: '12px 22px',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {TUENJAI_COMPANY_INFO.branchCount} Branches
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.24)',
                  borderRadius: 16,
                  padding: '12px 22px',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {TUENJAI_COMPANY_INFO.provinces.length} Southern Provinces
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.24)',
                  borderRadius: 16,
                  padding: '12px 22px',
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                LINE MINI App
              </div>
            </div>
          </div>

          {/* Right Brand Emblem Card */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: 280,
              height: 280,
              borderRadius: 48,
              background: '#FFFFFF',
              boxShadow: '0 28px 60px rgba(1, 34, 15, 0.42)',
              padding: 28,
            }}
          >
            <img
              src={brandIconSrc}
              alt="Tuenjai Panit Logo"
              width={216}
              height={216}
              style={{
                width: 216,
                height: 216,
                objectFit: 'contain',
              }}
            />
          </div>
        </div>

        {/* Bottom Contact Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 72px',
            background: 'rgba(1, 32, 14, 0.45)',
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            fontSize: 20,
            color: 'rgba(236, 253, 245, 0.88)',
          }}
        >
          <div style={{ display: 'flex', fontWeight: 700 }}>
            Tuenjai Panit Group Co., Ltd. · Surat Thani
          </div>
          <div style={{ display: 'flex', fontWeight: 700, color: '#FFF08A' }}>
            Call Center {TUENJAI_COMPANY_INFO.callCenterPhone}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
