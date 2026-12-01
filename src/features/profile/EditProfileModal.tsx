'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  IconCalendar,
  IconClose,
  IconEdit,
  IconLock,
  IconPhone,
  IconUser,
} from '@/components/ui/Icons';

interface EditProfileModalProps {
  isOpen: boolean;
  initialName: string;
  formattedBirthDate: string;
  formattedPhone: string | null;
  onClose: () => void;
  onSaveName: (newName: string) => Promise<void>;
}

export default function EditProfileModal({
  isOpen,
  initialName,
  formattedBirthDate,
  formattedPhone,
  onClose,
  onSaveName,
}: EditProfileModalProps) {
  const [editName, setEditName] = useState(initialName);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSaving) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isSaving, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = editName.trim();
    if (!trimmed) {
      setSaveError('กรุณาระบุชื่อ - นามสกุล');
      return;
    }

    setIsSaving(true);
    setSaveError('');
    try {
      await onSaveName(trimmed);
      onClose();
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : 'ไม่สามารถบันทึกชื่อได้ กรุณาลองใหม่'
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="แก้ไขโปรไฟล์"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061A0E]/75 p-0 sm:p-4 backdrop-blur-sm overscroll-none"
      onClick={() => {
        if (!isSaving) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-[24px] sm:rounded-[24px] bg-white shadow-2xl max-h-[88dvh] flex flex-col overflow-hidden"
      >
        {/* Fixed Header */}
        <div className="shrink-0 flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#A855F7] to-[#7E22CE] text-white">
              <IconEdit className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-[#0C2918]">แก้ไขโปรไฟล์</h3>
              <p className="text-[11px] text-gray-500">สามารถแก้ไขชื่อสมาชิกได้เท่านั้น</p>
            </div>
          </div>
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            aria-label="ปิดหน้าต่างแก้ไขโปรไฟล์"
            className="rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 transition"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-4">
          {saveError && (
            <div className="rounded-xl bg-[#FFF1F2] border border-[#E61E2A]/25 px-3.5 py-2.5 text-xs font-semibold text-[#C81622]">
              {saveError}
            </div>
          )}

          {/* Editable: Member Name (16px prevents iOS auto-zoom) */}
          <div>
            <label
              htmlFor="edit-member-name"
              className="text-xs font-bold text-[#143020] mb-1.5 flex items-center gap-1.5"
            >
              <IconUser className="w-3.5 h-3.5 text-[#04A148]" />
              <span>ชื่อ - นามสกุล</span>
              <span className="text-[#E61E2A]">*</span>
            </label>
            <input
              id="edit-member-name"
              type="text"
              required
              maxLength={80}
              value={editName}
              onChange={(e) => {
                setEditName(e.target.value);
                setSaveError('');
              }}
              placeholder="ระบุชื่อและนามสกุล"
              className="w-full text-[16px] leading-normal font-semibold text-[#0C2918] border border-gray-200 rounded-xl px-3.5 py-3 outline-none focus:border-[#04A148] focus:ring-2 focus:ring-[#04A148]/20 bg-[#F9FBFA] transition"
            />
          </div>

          {/* Read-only: Birthday */}
          <div>
            <label className="text-xs font-bold text-gray-500 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <IconCalendar className="w-3.5 h-3.5 text-gray-400" />
                <span>วันเกิดสมาชิก</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-400">
                <IconLock className="w-3 h-3" />
                แก้ไขไม่ได้
              </span>
            </label>
            <div className="w-full text-sm font-semibold text-gray-500 border border-gray-200/80 rounded-xl px-3.5 py-3 bg-gray-100/80 select-none">
              {formattedBirthDate}
            </div>
          </div>

          {/* Read-only: Phone */}
          {formattedPhone && (
            <div>
              <label className="text-xs font-bold text-gray-500 mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <IconPhone className="w-3.5 h-3.5 text-gray-400" />
                  <span>เบอร์โทรศัพท์สมาชิก</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-400">
                  <IconLock className="w-3 h-3" />
                  แก้ไขไม่ได้
                </span>
              </label>
              <div className="w-full text-sm font-mono font-semibold text-gray-500 border border-gray-200/80 rounded-xl px-3.5 py-3 bg-gray-100/80 select-none">
                {formattedPhone}
              </div>
            </div>
          )}

          <p className="text-[11px] text-gray-500 leading-relaxed">
            หากต้องการเปลี่ยนแปลงวันเกิดหรือเบอร์โทรศัพท์ กรุณาติดต่อพนักงานที่จุดบริการลูกค้าเตือนใจทุกสาขา
          </p>
        </div>

        {/* Fixed Footer */}
        <div className="shrink-0 px-5 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] border-t border-gray-100 bg-white flex gap-2.5">
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            className="flex-1 rounded-2xl bg-[#EDF5F0] py-3 text-xs font-bold text-[#0C2918] hover:bg-[#DFECE4] transition"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            disabled={isSaving || !editName.trim() || editName.trim() === initialName}
            className="flex-[1.5] rounded-2xl bg-[#027A36] hover:bg-[#025625] disabled:bg-gray-300 text-white py-3 text-xs font-bold shadow-sm transition active:scale-[0.98]"
          >
            {isSaving ? 'กำลังบันทึก...' : 'บันทึกชื่อใหม่'}
          </button>
        </div>
      </form>
    </div>
  );
}
