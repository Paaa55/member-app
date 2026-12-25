/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import { Member } from '@/types/member';
import {
  formatDisplayPhone,
  formatThaiDate,
  getMemberBarcodePhone,
  getMemberTier,
} from '@/lib/formatters';
import TuenjaiCardBackground from '@/components/ui/TuenjaiCardBackground';
import {
  IconBarcode,
  IconCalendar,
  IconCheck,
  IconChevronRight,
  IconCoins,
  IconCrown,
  IconEdit,
  IconIdCard,
  IconRefresh,
} from '@/components/ui/Icons';
import EditProfileModal from './EditProfileModal';
import MemberDetailsView from './MemberDetailsView';
import OnboardingPreviewHub from '@/features/preview/OnboardingPreviewHub';

interface ProfileTabProps {
  member: Member;
  linePictureUrl?: string;
  lineDisplayName?: string;
  onOpenScanner: () => void;
  onRefresh: () => void;
  onUpdateMemberName: (newName: string) => Promise<void>;
  isRefreshing: boolean;
  onReplaySplash?: () => void;
  onPreviewBirthday?: () => void;
}

export default function ProfileTab({
  member,
  linePictureUrl,
  lineDisplayName,
  onOpenScanner,
  onRefresh,
  onUpdateMemberName,
  isRefreshing,
  onReplaySplash,
  onPreviewBirthday,
}: ProfileTabProps) {
  const [showMemberInfo, setShowMemberInfo] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const showUiPreviewEntry = process.env.NEXT_PUBLIC_HIDE_UI_PREVIEW !== 'true';

  const tier = getMemberTier(member.currentPoints);
  const barcodePhone = getMemberBarcodePhone(member.phone);
  const formattedPhone = barcodePhone ? formatDisplayPhone(barcodePhone) : null;
  const formattedBirthDate = member.birthDate ? formatThaiDate(member.birthDate) : 'ยังไม่ได้ระบุ';

  const handleSaveName = async (newName: string) => {
    await onUpdateMemberName(newName);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2600);
  };

  return (
    <div className="space-y-3.5">
      {showMemberInfo ? (
        <MemberDetailsView
          member={member}
          linePictureUrl={linePictureUrl}
          lineDisplayName={lineDisplayName}
          saveSuccess={saveSuccess}
          onBack={() => setShowMemberInfo(false)}
          onEditName={() => setIsEditOpen(true)}
          onOpenScanner={onOpenScanner}
        />
      ) : (
        <>
          {saveSuccess && (
            <div className="rounded-2xl bg-[#E9F7EF] border border-[#04A148]/25 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-[#027A36]">
              <IconCheck className="w-4 h-4 shrink-0" />
              <span>อัปเดตชื่อสมาชิกเรียบร้อยแล้ว</span>
            </div>
          )}

          {/* Profile Header Card */}
          <section className="overflow-hidden rounded-[20px] bg-white tj-surface-shadow border border-[#04A148]/14">
            <div className="relative h-22 px-4 pt-3.5 flex items-start justify-between overflow-hidden">
              <TuenjaiCardBackground />

              <span className="relative inline-flex items-center gap-1.5 rounded-full bg-[#013B19]/55 border border-[#FFF08A]/50 px-3 py-1 text-[11px] font-extrabold text-[#FFF7C2] backdrop-blur-md">
                <IconCrown className="w-3.5 h-3.5 text-[#FFF08A]" />
                <span>{tier.name}</span>
              </span>

              <button
                type="button"
                onClick={() => setIsEditOpen(true)}
                aria-label="แก้ไขชื่อโปรไฟล์"
                className="relative inline-flex items-center gap-1 rounded-full bg-white/20 hover:bg-white/30 border border-white/35 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md active:scale-95 transition"
              >
                <IconEdit className="w-3 h-3" />
                <span>แก้ไข</span>
              </button>
            </div>

            <div className="px-5 pb-5 text-center">
              <div className="-mt-9 mb-2.5 flex justify-center relative z-10">
                {linePictureUrl ? (
                  <img
                    src={linePictureUrl}
                    alt={member.name}
                    className="h-18 w-18 rounded-full object-cover ring-4 ring-white shadow-md bg-white"
                  />
                ) : (
                  <div className="flex h-18 w-18 items-center justify-center rounded-full bg-[#04A148] text-white font-extrabold text-2xl ring-4 ring-white shadow-md">
                    {member.name.charAt(0) || 'ต'}
                  </div>
                )}
              </div>

              <h2 className="text-lg font-extrabold text-[#0C2918] tracking-tight truncate">
                {member.name}
              </h2>
              <p className="text-xs font-medium text-gray-500 mt-0.5 font-mono">
                {formattedPhone ? formattedPhone : tier.nameTh}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 text-left">
                <div className="rounded-2xl bg-[#F4FBF6] border border-[#04A148]/14 px-3.5 py-2.5 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFB020] to-[#EA580C] text-white shadow-xs">
                    <IconCoins className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-gray-500 leading-tight">
                      คะแนนสะสม
                    </p>
                    <p className="text-sm font-black text-[#0C2918] tabular-nums leading-tight mt-0.5 truncate">
                      {member.currentPoints.toLocaleString()}{' '}
                      <span className="text-[11px] font-bold text-[#027A36]">แต้ม</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4FBF6] border border-[#04A148]/14 px-3.5 py-2.5 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF3B47] to-[#D91620] text-white shadow-xs">
                    <IconCalendar className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-gray-500 leading-tight">วันเกิด</p>
                    <p className="text-xs font-extrabold text-[#0C2918] leading-tight mt-0.5 truncate">
                      {formattedBirthDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Profile Menu Items */}
          <div className="rounded-[20px] bg-white tj-surface-shadow border border-[#04A148]/12 divide-y divide-gray-100 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowMemberInfo(true)}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#F6FBF8] active:bg-[#EDF7F1] transition text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#06B853] to-[#027A36] text-white shadow-[0_6px_14px_rgba(4,161,72,0.30)]">
                  <IconIdCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#0C2918]">ข้อมูลสมาชิก</p>
                  <p className="text-[11px] text-gray-500">
                    ดูบัตรสมาชิก วันเกิด เบอร์โทร และสาขาหลัก
                  </p>
                </div>
              </div>
              <IconChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenScanner}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#F6FBF8] active:bg-[#EDF7F1] transition text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFB020] to-[#EA580C] text-white shadow-[0_6px_14px_rgba(234,88,12,0.28)]">
                  <IconBarcode className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#0C2918]">แสดงบาร์โค้ดสมาชิก</p>
                  <p className="text-[11px] text-gray-500">
                    เปิดบาร์โค้ดเต็มจอสำหรับแคชเชียร์สแกน
                  </p>
                </div>
              </div>
              <IconChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#F6FBF8] active:bg-[#EDF7F1] transition text-left disabled:opacity-50"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#22A7F0] to-[#0284C7] text-white shadow-[0_6px_14px_rgba(2,132,199,0.28)]">
                  <div className={isRefreshing ? 'animate-spin' : ''}>
                    <IconRefresh className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#0C2918]">อัปเดตข้อมูลสมาชิก</p>
                  <p className="text-[11px] text-gray-500">
                    {isRefreshing ? 'กำลังโหลดข้อมูลล่าสุด...' : 'ซิงก์คะแนนและข้อมูลบัตรล่าสุด'}
                  </p>
                </div>
              </div>
              <IconChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            </button>
          </div>

          {showUiPreviewEntry && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setIsPreviewOpen(true)}
                className="w-full rounded-[20px] border border-dashed border-[#04A148]/30 bg-white/80 hover:bg-[#F4FBF6] px-4 py-3 flex items-center justify-between text-left active:scale-[0.99] transition"
              >
                <div>
                  <p className="text-xs font-extrabold text-[#027A36]">
                    พรีวิวหน้าสมัครสมาชิกเริ่มต้น (UI Preview)
                  </p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    ทดลองดูหน้าต้อนรับ / สมัคร LINE / สมัครเบอร์โทร โดยไม่กระทบข้อมูลสมาชิก
                  </p>
                </div>
                <IconChevronRight className="w-4 h-4 text-[#027A36] shrink-0" />
              </button>

              {onReplaySplash && (
                <button
                  type="button"
                  onClick={onReplaySplash}
                  className="w-full rounded-[20px] border border-dashed border-[#04A148]/30 bg-white/80 hover:bg-[#F4FBF6] px-4 py-3 flex items-center justify-between text-left active:scale-[0.99] transition"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#027A36]">
                      ทดสอบ Animation หน้าโหลด (น้ำสีเขียวหุบเข้าไอคอน)
                    </p>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      เล่นซ้ำแอนิเมชันตอนโหลดเสร็จเข้าสู่หน้าหลัก
                    </p>
                  </div>
                  <IconChevronRight className="w-4 h-4 text-[#027A36] shrink-0" />
                </button>
              )}

              {onPreviewBirthday && (
                <button
                  type="button"
                  onClick={onPreviewBirthday}
                  className="w-full rounded-[20px] border border-dashed border-[#E61E2A]/30 bg-white/80 hover:bg-[#FFF5F5] px-4 py-3 flex items-center justify-between text-left active:scale-[0.99] transition"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#C81622]">
                      ดูตัวอย่างหน้าจอวันเกิด (Happy Birthday Preview)
                    </p>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      ทดลองเปิดหน้าอวยพรวันเกิด + แบนเนอร์เดือนเกิด (แสดงในหน้าหลักด้วย)
                    </p>
                  </div>
                  <IconChevronRight className="w-4 h-4 text-[#C81622] shrink-0" />
                </button>
              )}
            </div>
          )}
        </>
      )}

      {isPreviewOpen && (
        <OnboardingPreviewHub
          displayName={lineDisplayName || member.name}
          pictureUrl={linePictureUrl}
          onClose={() => setIsPreviewOpen(false)}
        />
      )}

      {isEditOpen && (
        <EditProfileModal
          key={member.name}
          isOpen={isEditOpen}
          initialName={member.name}
          formattedBirthDate={formattedBirthDate}
          formattedPhone={formattedPhone}
          onClose={() => setIsEditOpen(false)}
          onSaveName={handleSaveName}
        />
      )}
    </div>
  );
}
