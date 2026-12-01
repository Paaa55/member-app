'use client';

import { useEffect } from 'react';
import { Member } from '../types/member';
import { generateMemberQrPayload } from '../utils/formatters';
import { IconShield, IconAlertTriangle, IconClose, IconCheck } from './Icons';

interface SecurityNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: Member;
}

export default function SecurityNoticeModal({
  isOpen,
  onClose,
  member,
}: SecurityNoticeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const rawPayload = generateMemberQrPayload(member);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ข้อกำหนดความปลอดภัยและ POS Architecture"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A0E]/75 p-4 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F7EF] text-[#027A36]">
              <IconShield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-[#0C2918] text-sm">
                ข้อกำหนดความปลอดภัย & POS Architecture
              </h3>
              <p className="text-[11px] text-gray-500 font-medium">
                Security & POS API Integration Contract
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            aria-label="ปิดหน้าต่าง"
            className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Security Commitments */}
        <div className="py-4 space-y-4 text-xs">
          <div>
            <h4 className="font-bold text-[#0C2918] mb-2 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#04A148]" />
              หลักการความปลอดภัยข้อมูลส่วนบุคคล (Data Privacy)
            </h4>
            <ul className="space-y-2 text-gray-600 pl-1">
              <li className="flex items-start gap-2">
                <IconCheck className="w-4 h-4 text-[#04A148] shrink-0 mt-0.5" />
                <span><strong>ไม่ระบุเบอร์โทรศัพท์:</strong> ป้องกันการแอบบันทึกภาพบาร์โค้ดเพื่อนำเบอร์ไปใช้งาน</span>
              </li>
              <li className="flex items-start gap-2">
                <IconCheck className="w-4 h-4 text-[#04A148] shrink-0 mt-0.5" />
                <span><strong>ไม่ระบุ LINE ID Token หรือ Access Token:</strong> ป้องกัน Token รั่วไหล</span>
              </li>
              <li className="flex items-start gap-2">
                <IconCheck className="w-4 h-4 text-[#04A148] shrink-0 mt-0.5" />
                <span><strong>ใช้รหัสประจำตัวแบบ Opaque Identifier:</strong> มีเพียงระบบ POS ที่ได้รับอนุญาตเท่านั้นที่จะจับคู่ข้อมูลได้</span>
              </li>
            </ul>
          </div>

          {/* Current Payload Inspection */}
          <div>
            <h4 className="font-bold text-[#0C2918] mb-1.5">
              โครงสร้าง Payload ของรหัสประจำตัว:
            </h4>
            <pre className="rounded-xl bg-[#0B2214] p-3 text-[11px] font-mono text-[#6EE7B7] overflow-x-auto whitespace-pre-wrap">
              {JSON.stringify(JSON.parse(rawPayload), null, 2)}
            </pre>
            <p className="text-[11px] text-gray-500 mt-1">
              *ข้อมูลข้างต้นเป็นโครงสร้างสาธิต (Demo Payload) เพื่อรองรับการทดสอบ UI/UX
            </p>
          </div>

          {/* Production POS Requirements */}
          <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200/70">
            <h4 className="font-bold text-amber-950 mb-1 flex items-center gap-1.5">
              <IconAlertTriangle className="w-4 h-4 text-amber-700" />
              <span>ข้อจำกัดและการพัฒนาสำหรับ Production POS</span>
            </h4>
            <p className="text-amber-900/90 leading-relaxed text-[11px]">
              บาร์โค้ดในเวอร์ชันนี้เป็น <strong>Identity Representation สำหรับทดสอบหน้าบ้าน</strong> ยังไม่ถือเป็น Production-ready สำหรับการตัดแต้มหรือหักเงิน จนกว่าจะมีการพัฒนาระบบฝั่ง Backend ดังนี้:
            </p>
            <ol className="list-decimal pl-4 mt-2 space-y-1 text-amber-950 text-[11px]">
              <li>ระบบ <strong>Dynamic TOTP / One-Time Token</strong> ที่หมดอายุภายใน 60 วินาที</li>
              <li>การป้องกัน <strong>Replay Attack</strong> (ป้องกันการถ่ายรูปบาร์โค้ดไปใช้ซ้ำ)</li>
              <li>API Endpoint <code>POST /api/pos/members/scan</code> ฝั่ง Backend สำหรับเครื่องสแกน POS</li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-gray-100">
          <button
            onClick={onClose}
            type="button"
            className="w-full rounded-2xl bg-[#027A36] py-3 text-xs font-bold text-white hover:bg-[#025625] active:scale-[0.98] transition"
          >
            รับทราบและปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}
