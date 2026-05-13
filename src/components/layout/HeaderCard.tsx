import React from 'react';

export interface HeaderCardProps {
  className?: string;
  text?: string;
}

function Information({ className }: { className?: string }) {
  return (
    <div className={className || 'overflow-clip relative size-[24px]'} data-node-id="8357:23788">
      {/* Info icon placeholder */}
    </div>
  );
}

export default function HeaderCard({ className, text = '{Long Header}' }: HeaderCardProps) {
  return (
    <div
      className={`bg-[rgba(255,255,255,0.8)] content-stretch flex gap-[4px] h-[40px] items-center overflow-clip px-[16px] py-[4px] relative rounded-tl-[4px] rounded-tr-[4px] w-[810px] ${
        className || ''
      }`}
      data-node-id="8361:6969"
    >
      <Information className="overflow-clip relative shrink-0 size-[18px]" />
      <div className="flex flex-col font-['Sarabun:ExtraBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#212121] text-[14px] whitespace-nowrap">
        <p className="leading-[1.45]">{text}</p>
      </div>
      <div className="relative shrink-0 size-[16px]">
        {/* One report icon placeholder */}
      </div>
      <div className="flex-[1_0_0] h-0 min-w-px relative">
        {/* Expander placeholder */}
      </div>
      <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
        <div className="bg-gradient-to-b border border-[rgba(0,0,0,0.1)] border-solid content-stretch flex from-white items-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 to-[#efefef] to-[88.021%]">
          {/* Export icon placeholder */}
          <div className="content-stretch flex items-center px-[8px] relative shrink-0">
            <div className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-[#212121] text-[14px] text-center whitespace-nowrap">
              <p className="leading-[1.45]">Export</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-b content-stretch flex from-[#ffcf36] items-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 to-[#fcb034] to-[88.021%]">
          {/* Add icon placeholder */}
          <div className="content-stretch flex items-center px-[8px] relative shrink-0">
            <div className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-[#212121] text-[14px] text-center whitespace-nowrap">
              <p className="leading-[1.45]">Add</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
