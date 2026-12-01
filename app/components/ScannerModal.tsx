/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Member } from '../types/member';
import { formatMemberCode, generateMemberQrPayload, getMemberTier } from '../utils/formatters';
import Barcode from './Barcode';
import TuenjaiLogo from './TuenjaiLogo';
import {
  IconBarcode,
  IconQrCode,
  IconClose,
  IconSun,
  IconShield,
} from './Icons';

interface ScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: Member;
  linePictureUrl?: string;
  initialTab?: 'barcode' | 'qr';
}

export default function ScannerModal({
  isOpen,
  onClose,
  member,
  linePictureUrl,
  initialTab = 'barcode',
}: ScannerModalProps) {
  const [selectedTab, setSelectedTab] = useState<'barcode' | 'qr' | null>(null);
  const activeTab = selectedTab ?? initialTab;

  const handleClose = () => {
    setSelectedTab(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTab(null);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tier = getMemberTier(member.currentPoints);
  const qrPayload = generateMemberQrPayload(member);
  const rawMemberCode = member.memberCode || member.id.slice(0, 8).toUpperCase();
  const displayMemberCode = formatMemberCode(member.memberCode);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="หน้าจอสแกนบัตรสมาชิก เตือนใจ Member"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A0E]/85 p-4 backdrop-blur-md transition-opacity duration-300"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl text-center flex flex-col items-center border border-white/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          type="button"
          aria-label="ปิดหน้าต่างสแกน"
          className="absolute right-4 top-4 rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition"
        >
          <IconClose className="w-5 h-5" />
        </button>

        {/* Official Tuenjai Logo */}
        <div className="flex flex-col items-center gap-1.5 mb-2">
          <TuenjaiLogo variant="header" />
          <span className="text-[11px] font-bold tracking-wider text-[#027A36] uppercase">
            เตือนใจ Member Pass
          </span>
        </div>

        {/* Member Profile peek */}
        <div className="flex items-center gap-2.5 my-2">
          {linePictureUrl ? (
            <img
              src={linePictureUrl}
              alt={member.name}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#04A148]"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#04A148] text-white font-bold text-sm">
              {member.name.charAt(0) || 'M'}
            </div>
          )}
          <div className="text-left">
            <h3 className="text-sm font-bold text-[#0C2918] line-clamp-1">{member.name}</h3>
            <span className="text-[11px] font-bold text-[#027A36]">{tier.name}</span>
          </div>
        </div>

        {/* Tab Switcher: Barcode vs QR Code */}
        <div className="my-2 inline-flex rounded-xl bg-[#EDF5F0] p-1">
          <button
            type="button"
            onClick={() => setSelectedTab('barcode')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'barcode'
                ? 'bg-[#027A36] text-white shadow-sm'
                : 'text-[#365443] hover:text-[#0C2918]'
            }`}
          >
            <IconBarcode className="w-4 h-4" />
            <span>บาร์โค้ดเส้น</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedTab('qr')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'qr'
                ? 'bg-[#027A36] text-white shadow-sm'
                : 'text-[#365443] hover:text-[#0C2918]'
            }`}
          >
            <IconQrCode className="w-4 h-4" />
            <span>คิวอาร์โค้ด</span>
          </button>
        </div>

        {/* Scanner Target Container */}
        <div className="my-3 w-full rounded-2xl border-2 border-[#04A148]/25 bg-white p-4 shadow-sm flex flex-col items-center">
          {activeTab === 'barcode' ? (
            <div className="w-full flex flex-col items-center justify-center py-3">
              <Barcode
                value={rawMemberCode}
                width={2.4}
                height={78}
                displayValue={false}
                lineColor="#0B2214"
                className="w-full h-20 max-w-[300px]"
              />
              <div className="mt-3 text-center">
                <p className="text-[11px] text-gray-500 font-medium">รหัสสมาชิกสำหรับแคชเชียร์</p>
                <p className="font-mono text-xl font-extrabold tracking-[0.25em] text-[#0C2918]">
                  {displayMemberCode}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-2">
              <QRCodeSVG
                value={qrPayload}
                size={210}
                level="M"
                includeMargin={true}
                fgColor="#0B2214"
                className="w-52 h-52"
              />
              <div className="mt-2 text-center">
                <p className="text-[11px] text-gray-500 font-medium">รหัสสมาชิก</p>
                <p className="font-mono text-lg font-extrabold tracking-widest text-[#0C2918]">
                  {displayMemberCode}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Screen Brightness Advice */}
        <div className="mt-1 flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-left text-amber-900 w-full border border-amber-200/70">
          <IconSun className="w-5 h-5 text-amber-600 shrink-0" />
          <p className="text-[11px] leading-tight text-amber-950 font-medium">
            แนะนำให้ปรับความสว่างหน้าจอให้อยู่ในระดับสูงสุด เพื่อให้เครื่องสแกนบาร์โค้ดอ่านได้รวดเร็ว
          </p>
        </div>

        {/* Security Assurance */}
        <div className="mt-3 w-full text-[11px] text-gray-500 flex items-center justify-between border-t border-gray-100 pt-2.5">
          <span className="flex items-center gap-1">
            <IconShield className="w-3.5 h-3.5 text-[#04A148]" />
            <span>มาตรฐานความปลอดภัย Opaque ID</span>
          </span>
          <span className="text-[#027A36] font-bold">POS Ready</span>
        </div>

        <button
          onClick={handleClose}
          type="button"
          className="mt-4 w-full rounded-2xl bg-[#027A36] hover:bg-[#025625] active:scale-[0.98] py-3.5 text-sm font-bold text-white transition shadow-md"
        >
          เสร็จสิ้น
        </button>
      </div>
    </div>
  );
}
