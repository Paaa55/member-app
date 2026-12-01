'use client';

import { Member } from '../types/member';
import { formatMemberCode, formatThaiDate, getMemberTier } from '../utils/formatters';
import { IconStar, IconShield } from './Icons';

interface MemberInfoSectionProps {
  member: Member;
  onOpenSecurityModal: () => void;
}

export default function MemberInfoSection({
  member,
  onOpenSecurityModal,
}: MemberInfoSectionProps) {
  const tier = getMemberTier(member.currentPoints);
  const displayMemberCode = formatMemberCode(member.memberCode);
  const formattedCreatedDate = formatThaiDate(member.createdAt);

  const progressPercent = Math.min(
    100,
    Math.max(0, (member.currentPoints / tier.nextTierPoints) * 100)
  );

  return (
    <div className="w-full mt-5 space-y-3.5">
      {/* Tier Progress Card */}
      <section className="rounded-[24px] bg-white p-5 tj-surface-shadow border border-[#04A148]/12">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-200/70">
              <IconStar className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-[#0C2918] tracking-wide">
                ระดับสมาชิก: {tier.name}
              </h4>
              <p className="text-[11px] text-gray-500">
                สิทธิประโยชน์สะสมคะแนนเตือนใจพาณิชย์
              </p>
            </div>
          </div>
          <span className="text-[10px] bg-amber-50 text-amber-800 font-extrabold px-2.5 py-1 rounded-full border border-amber-200/70">
            {tier.name.split(' ')[0]}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-2.5">
          <div className="flex justify-between text-xs mb-1.5 font-medium">
            <span className="text-gray-600">
              คะแนนปัจจุบัน:{' '}
              <strong className="text-[#0C2918] font-extrabold tabular-nums">
                {member.currentPoints.toLocaleString()}
              </strong>{' '}
              แต้ม
            </span>
            <span className="text-[#027A36] font-bold">
              เป้าหมาย: {tier.nextTierName}
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={Math.round(progressPercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="ความคืบหน้าระดับสมาชิก"
            className="w-full h-2.5 rounded-full bg-[#E9F5EE] overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#027A36] via-[#04A148] to-[#22C55E] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-gray-500 mt-2 text-right font-medium">
            {tier.id === 'PLATINUM'
              ? 'คุณอยู่ในสมาชิกระดับสูงสุดแล้ว'
              : `ต้องการอีก ${(tier.nextTierPoints - member.currentPoints).toLocaleString()} แต้ม เพื่อเลื่อนเป็น ${tier.nextTierName}`}
          </p>
        </div>
      </section>

      {/* Official Membership Details Table */}
      <section className="rounded-[24px] bg-white p-5 tj-surface-shadow border border-[#04A148]/12">
        <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
          <h4 className="text-xs font-extrabold text-[#0C2918] tracking-wide flex items-center gap-2">
            <span className="h-3.5 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
            <span>ข้อมูลสมาชิก</span>
          </h4>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[10px] font-bold text-[#027A36] border border-[#04A148]/15">
            <span className="h-1.5 w-1.5 rounded-full bg-[#04A148]" />
            {member.status === 'ACTIVE' ? 'สถานะปกติ' : member.status}
          </span>
        </div>

        <dl className="mt-2 divide-y divide-gray-100 text-xs">
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-gray-500">รหัสสมาชิก</dt>
            <dd className="font-mono font-bold text-[#0C2918] tracking-wider">
              {displayMemberCode}
            </dd>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <dt className="text-gray-500">วันที่สมัครสมาชิก</dt>
            <dd className="font-semibold text-[#183524]">
              {formattedCreatedDate}
            </dd>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <dt className="text-gray-500">สถานะบัตร</dt>
            <dd className="font-bold text-[#027A36]">
              {member.status}
            </dd>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <dt className="text-gray-500">สาขาหลัก</dt>
            <dd className="font-semibold text-[#183524]">
              {member.homeBranchCode || 'สาขาสำนักงานใหญ่ (HQ)'}
            </dd>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <dt className="text-gray-500">ช่องทางเชื่อมต่อ</dt>
            <dd className="inline-flex items-center gap-1.5 font-bold text-[#049940]">
              <svg className="w-3.5 h-3.5 fill-[#06C755]" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.48 2 2 5.82 2 10.53c0 4.22 3.59 7.74 8.44 8.41.33.07.78.22.89.51.1.26.07.67.03.93l-.15.9c-.05.28-.22 1.11.97.6 1.19-.5 6.44-3.8 8.79-6.5C22.42 13.78 22 12.22 22 10.53 22 5.82 17.52 2 12 2z" />
              </svg>
              LINE MINI App
            </dd>
          </div>
        </dl>
      </section>

      {/* POS Security & Architecture Information Banner */}
      <div className="rounded-2xl bg-[#EBF7F0] p-4 border border-[#04A148]/20 flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#027A36] shadow-xs shrink-0 mt-0.5">
            <IconShield className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-xs font-bold text-[#0C2918]">
              ระบบความปลอดภัยดิจิทัล (POS Security)
            </h5>
            <p className="text-[11px] text-[#264C36] mt-0.5 leading-relaxed">
              บาร์โค้ดและ QR Code ไม่เก็บเบอร์โทรศัพท์หรือ Token ส่วนตัว ใช้โครงสร้าง Payload ปลอดภัยสำหรับเชื่อมต่อ POS
            </p>
          </div>
        </div>
        <button
          onClick={onOpenSecurityModal}
          type="button"
          className="text-xs font-bold text-[#027A36] hover:text-[#025625] underline underline-offset-2 shrink-0 pt-0.5"
        >
          อ่านเพิ่มเติม
        </button>
      </div>
    </div>
  );
}
