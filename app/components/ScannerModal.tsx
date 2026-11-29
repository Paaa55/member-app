/* eslint-disable @next/next/no-img-element */
'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Member } from '../types/member';
import { formatMemberCode, generateMemberQrPayload, getMemberTier } from '../utils/formatters';
import Barcode from './Barcode';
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
  const [activeTab, setActiveTab] = useState<'barcode' | 'qr'>(initialTab);

  if (!isOpen) return null;

  const tier = getMemberTier(member.currentPoints);
  const qrPayload = generateMemberQrPayload(member);
  const rawMemberCode = member.memberCode || member.id.slice(0, 8).toUpperCase();
  const displayMemberCode = formatMemberCode(member.memberCode);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl text-center flex flex-col items-center animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="ปิดหน้าต่างสแกน"
          className="absolute right-4 top-4 rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition"
        >
          <IconClose className="w-5 h-5" />
        </button>

        {/* Brand Crest */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#062013] text-white text-xs font-black">
            TJ
          </div>
          <span className="text-xs font-black tracking-[0.2em] text-[#062013] uppercase">
            TJ Member Pass
          </span>
        </div>

        {/* Member Profile peek */}
        <div className="flex items-center gap-2.5 my-2">
          {linePictureUrl ? (
            <img
              src={linePictureUrl}
              alt={member.name}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-emerald-600"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900 text-white font-bold text-sm">
              {member.name.charAt(0) || 'M'}
            </div>
          )}
          <div className="text-left">
            <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{member.name}</h3>
            <span className="text-[11px] font-semibold text-emerald-800">{tier.name}</span>
          </div>
        </div>

        {/* Tab Switcher: Barcode (เส้น) vs QR Code */}
        <div className="my-2 inline-flex rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('barcode')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'barcode'
                ? 'bg-[#062013] text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <IconBarcode className="w-4 h-4" />
            <span>บาร์โค้ดเส้น</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('qr')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'qr'
                ? 'bg-[#062013] text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <IconQrCode className="w-4 h-4" />
            <span>คิวอาร์โค้ด</span>
          </button>
        </div>

        {/* Scanner Target Container */}
        <div className="my-3 w-full rounded-2xl border-2 border-emerald-500/25 bg-white p-4 shadow-sm flex flex-col items-center">
          {activeTab === 'barcode' ? (
            /* Large 1D Barcode */
            <div className="w-full flex flex-col items-center justify-center py-3">
              <Barcode
                value={rawMemberCode}
                width={2.4}
                height={78}
                displayValue={false}
                className="w-full h-20 max-w-[300px]"
              />
              <div className="mt-3 text-center">
                <p className="text-[11px] text-gray-400 font-medium">รหัสสมาชิกสำหรับแคชเชียร์</p>
                <p className="font-mono text-xl font-extrabold tracking-[0.25em] text-[#062013]">
                  {displayMemberCode}
                </p>
              </div>
            </div>
          ) : (
            /* Large 2D QR Code */
            <div className="flex flex-col items-center justify-center py-2">
              <QRCodeSVG
                value={qrPayload}
                size={210}
                level="M"
                includeMargin={true}
                className="w-52 h-52"
              />
              <div className="mt-2 text-center">
                <p className="text-[11px] text-gray-400 font-medium">รหัสสมาชิก</p>
                <p className="font-mono text-lg font-extrabold tracking-widest text-[#062013]">
                  {displayMemberCode}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Screen Brightness Advice (NO EMOJI) */}
        <div className="mt-1 flex items-center gap-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-left text-amber-900 w-full border border-amber-200/60">
          <IconSun className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <p className="text-[11px] leading-tight text-amber-950 font-medium">
            แนะนำให้ปรับความสว่างหน้าจอให้อยู่ในระดับสูงสุด เพื่อให้เครื่องสแกนบาร์โค้ดอ่านได้รวดเร็ว
          </p>
        </div>

        {/* Security Assurance */}
        <div className="mt-3 w-full text-[10px] text-gray-400 flex items-center justify-between border-t border-gray-100 pt-2.5">
          <span className="flex items-center gap-1">
            <IconShield className="w-3.5 h-3.5 text-emerald-600" />
            <span>มาตรฐานความปลอดภัย Opaque ID</span>
          </span>
          <span className="text-gray-500 font-medium">POS Ready</span>
        </div>

        <button
          onClick={onClose}
          type="button"
          className="mt-4 w-full rounded-xl bg-[#062013] hover:bg-[#0B351E] py-3.5 text-sm font-bold text-white transition shadow-md"
        >
          เสร็จสิ้น
        </button>
      </div>
    </div>
  );
}
