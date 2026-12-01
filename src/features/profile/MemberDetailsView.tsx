'use client';

import { Member } from '@/types/member';
import {
  formatDisplayPhone,
  formatMemberCode,
  formatThaiDate,
  getMemberBarcodePhone,
  getMemberTier,
} from '@/lib/formatters';
import MembershipCard from '@/features/membership/MembershipCard';
import {
  IconArrowLeft,
  IconCheck,
  IconCrown,
  IconEdit,
} from '@/components/ui/Icons';

interface MemberDetailsViewProps {
  member: Member;
  linePictureUrl?: string;
  lineDisplayName?: string;
  saveSuccess: boolean;
  onBack: () => void;
  onEditName: () => void;
  onOpenScanner: () => void;
}

export default function MemberDetailsView({
  member,
  linePictureUrl,
  lineDisplayName,
  saveSuccess,
  onBack,
  onEditName,
  onOpenScanner,
}: MemberDetailsViewProps) {
  const tier = getMemberTier(member.currentPoints);
  const barcodePhone = getMemberBarcodePhone(member.phone);
  const formattedPhone = barcodePhone ? formatDisplayPhone(barcodePhone) : null;
  const formattedBirthDate = member.birthDate ? formatThaiDate(member.birthDate) : 'ยังไม่ได้ระบุ';
  const displayMemberCode = formatMemberCode(member.memberCode, member.id);
  const formattedCreatedDate = formatThaiDate(member.createdAt);

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#027A36] hover:text-[#025625] py-1 px-2 -ml-2 rounded-xl hover:bg-[#E9F7EF] transition"
        >
          <IconArrowLeft className="w-4 h-4" />
          <span>กลับหน้าโปรไฟล์</span>
        </button>

        <button
          type="button"
          onClick={onEditName}
          className="inline-flex items-center gap-1 rounded-full bg-[#E9F7EF] px-3 py-1 text-xs font-bold text-[#027A36] hover:bg-[#DAF2E4] transition"
        >
          <IconEdit className="w-3.5 h-3.5" />
          <span>แก้ไขชื่อ</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="rounded-2xl bg-[#E9F7EF] border border-[#04A148]/25 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-[#027A36]">
          <IconCheck className="w-4 h-4 shrink-0" />
          <span>อัปเดตชื่อสมาชิกเรียบร้อยแล้ว</span>
        </div>
      )}

      {/* Member Card */}
      <MembershipCard
        member={member}
        linePictureUrl={linePictureUrl}
        lineDisplayName={lineDisplayName}
        onExpandScanner={onOpenScanner}
      />

      {/* Official Membership Details */}
      <section className="rounded-[20px] bg-white p-5 tj-surface-shadow border border-[#04A148]/12">
        <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
          <h2 className="text-sm font-extrabold text-[#0C2918] flex items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-[#04A148]" aria-hidden="true" />
            <span>ข้อมูลสมาชิก</span>
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7EF] px-2.5 py-0.5 text-[10px] font-bold text-[#027A36]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#04A148]" />
            {member.status === 'ACTIVE' ? 'สถานะปกติ' : member.status}
          </span>
        </div>

        <dl className="mt-2 divide-y divide-gray-100 text-xs">
          <div className="flex items-center justify-between py-3">
            <dt className="text-gray-500">ชื่อสมาชิก</dt>
            <dd className="font-bold text-[#0C2918]">{member.name}</dd>
          </div>

          <div className="flex items-center justify-between py-3">
            <dt className="text-gray-500">วันเกิด</dt>
            <dd className="font-semibold text-[#183524]">{formattedBirthDate}</dd>
          </div>

          <div className="flex items-center justify-between py-3">
            <dt className="text-gray-500">ระดับสมาชิก</dt>
            <dd className="inline-flex items-center gap-1 font-bold text-amber-700">
              <IconCrown className="w-3.5 h-3.5 text-amber-500" />
              <span>{tier.name}</span>
            </dd>
          </div>

          {formattedPhone && (
            <div className="flex items-center justify-between py-3">
              <dt className="text-gray-500">เบอร์โทรศัพท์สมาชิก</dt>
              <dd className="font-mono font-bold text-[#027A36] tracking-wider">
                {formattedPhone}
              </dd>
            </div>
          )}

          <div className="flex items-center justify-between py-3">
            <dt className="text-gray-500">รหัสอ้างอิงสมาชิก</dt>
            <dd className="font-mono font-semibold text-[#183524] tracking-wider">
              {displayMemberCode}
            </dd>
          </div>

          <div className="flex items-center justify-between py-3">
            <dt className="text-gray-500">วันที่สมัครสมาชิก</dt>
            <dd className="font-semibold text-[#183524]">{formattedCreatedDate}</dd>
          </div>

          <div className="flex items-center justify-between py-3">
            <dt className="text-gray-500">สาขาหลัก</dt>
            <dd className="font-semibold text-[#183524]">
              {member.homeBranchCode || 'สาขาสำนักงานใหญ่ (HQ)'}
            </dd>
          </div>

          <div className="flex items-center justify-between py-3">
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
    </div>
  );
}
