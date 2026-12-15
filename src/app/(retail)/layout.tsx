import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import RetailHeader from '@/components/retail/RetailHeader';
import RetailFooter from '@/components/retail/RetailFooter';
import { RetailAuthProvider } from '@/providers/RetailAuthProvider';
import { SITE_NAME, SITE_URL } from '@/lib/siteConfig';
import { TUENJAI_COMPANY_INFO } from '@/data/retail/company';

export const metadata: Metadata = {
  title: {
    default: 'เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน | Tuenjai Panit Group',
    template: '%s | เตือนใจพาณิชย์',
  },
  description:
    'เว็บไซต์หลัก บริษัท เตือนใจพาณิชย์กรุ๊ป จำกัด ครบดี ถูกดี คู่ชุมชน ชมโปรโมชั่น ข่าวสารกิจกรรม ค้นหาสาขาใกล้บ้านทั่วภาคใต้ และเข้าสู่ระบบสมาชิก TJ Member',
  openGraph: {
    type: 'website',
    locale: 'th_TH',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน | Tuenjai Panit Group',
    description:
      'แคมเปญโปรโมชั่นสุดคุ้ม แคตตาล็อกสินค้าคัดสรร ค้นหา 36 สาขาทั่วภาคใต้ และสิทธิพิเศษสมาชิก TJ Member',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'เตือนใจพาณิชย์ · ครบดี ถูกดี คู่ชุมชน',
    description:
      'แคมเปญโปรโมชั่นสุดคุ้ม แคตตาล็อกสินค้าคัดสรร ค้นหา 36 สาขาทั่วภาคใต้ และสิทธิพิเศษสมาชิก TJ Member',
  },
};

const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: TUENJAI_COMPANY_INFO.legalNameTh,
      alternateName: [TUENJAI_COMPANY_INFO.brandNameTh, TUENJAI_COMPANY_INFO.brandNameEn],
      url: SITE_URL,
      logo: `${SITE_URL}/images/brand/tuenjai-icon.png`,
      telephone: `+66-${TUENJAI_COMPANY_INFO.callCenterPhone.replace(/^0/, '')}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '14/5 หมู่ที่ 8 ต.เวียงสระ อ.เวียงสระ',
        addressLocality: 'เวียงสระ',
        addressRegion: 'สุราษฎร์ธานี',
        postalCode: '84190',
        addressCountry: 'TH',
      },
      areaServed: TUENJAI_COMPANY_INFO.provinces.map((province) => ({
        '@type': 'AdministrativeArea',
        name: province,
      })),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'th-TH',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  ],
};

const SERIALIZED_JSON_LD = JSON.stringify(ORGANIZATION_JSON_LD).replace(/</g, '\\u003c');

/**
 * Retail Website Route Group Layout.
 * Intentionally isolated from LiffProvider so public retail pages
 * never initialize LIFF or trigger automatic LINE login.
 */
export default function RetailLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <RetailAuthProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: SERIALIZED_JSON_LD }}
      />
      <div className="min-h-dvh flex flex-col bg-white text-[#112418] selection:bg-[#04A148]/20">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#025625] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          ข้ามไปยังเนื้อหาหลัก
        </a>
        <RetailHeader />
        <div id="main-content" className="flex-1 flex flex-col">
          {children}
        </div>
        <RetailFooter />
      </div>
    </RetailAuthProvider>
  );
}
