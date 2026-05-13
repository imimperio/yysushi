import React from 'react';

export interface HeaderPageProps {
  className?: string;
  text?: string;
}

function BackIOs({ className }: { className?: string }) {
  return (
    <div className={className || 'overflow-clip relative size-[24px]'} data-node-id="8357:6131">
      {/* Back icon placeholder */}
    </div>
  );
}

export default function HeaderPage({ className, text = '{ข้อมูลความยั่งยืน}' }: HeaderPageProps) {
  return (
    <div className={className || 'content-stretch flex items-center py-[4px] relative w-[810px]'} data-node-id="8361:6955">
      <BackIOs />
      <p className="flex-[1_0_0] font-['Sarabun:ExtraBold',sans-serif] leading-[normal] min-w-px not-italic relative text-[#212121] text-[22px]">
        {text}
      </p>
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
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
