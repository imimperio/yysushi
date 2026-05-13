import React from 'react';

export interface LabelProps {
  className?: string;
  icon?: boolean;
  icon1?: React.ReactNode | null;
  primary?: boolean;
  text?: string;
}

export default function Label({ className, icon = true, icon1 = null, primary = true, text = '{ชื่อบริษัท}' }: LabelProps) {
  return (
    <div className={className || 'content-stretch flex items-center justify-center relative'}>
      <div className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-[#212121] text-[14px] whitespace-nowrap">
        <p className="leading-[1.45]">{text}</p>
      </div>
      {primary && (
        <div className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-[#c60651] text-[14px] whitespace-nowrap">
          <p className="leading-[1.45]">*</p>
        </div>
      )}
      <div className="flex flex-row items-center self-stretch">
        {icon && (
          <div className="content-stretch flex h-full items-center justify-center pl-[4px] pt-[2px] relative shrink-0">
            {icon1 || (
              <div className="relative shrink-0 size-[12px]">
                {/* Help icon placeholder */}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
