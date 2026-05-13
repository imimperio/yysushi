import React from 'react';

export interface ModalProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  title?: string;
  children?: React.ReactNode;
}

export default function Modal({ className, isOpen = false, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)]" onClick={onClose}></div>
      <div
        className={`bg-white border border-[rgba(0,0,0,0.1)] border-solid overflow-clip relative rounded-[10px] w-[500px] ${
          className || ''
        }`}
      >
        {title && (
          <div className="content-stretch flex items-center justify-between px-[24px] py-[20px] relative">
            <p className="font-['Sarabun:ExtraBold',sans-serif] leading-[normal] not-italic relative text-[#212121] text-[22px]">
              {title}
            </p>
            <button onClick={onClose} className="relative shrink-0 size-[24px]">
              {/* Close icon placeholder */}
            </button>
          </div>
        )}
        <div className="px-[24px] pb-[24px]">{children}</div>
      </div>
    </div>
  );
}
