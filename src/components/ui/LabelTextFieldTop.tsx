import React from 'react';

export interface LabelTextFieldTopProps {
  className?: string;
  labelText?: string;
  placeholder?: string;
}

export default function LabelTextFieldTop({
  className,
  labelText = 'ชื่อบริษัท',
  placeholder = 'ex. สุดด ทองมา',
}: LabelTextFieldTopProps) {
  return (
    <div
      className={className || 'content-stretch flex flex-col gap-[var(--spacing-4)] items-start relative w-[354px]'}
    >
      <div className="content-stretch flex items-center relative shrink-0 w-full">
        <div className="flex flex-col font-[var(--font-family-base)] justify-center leading-[0] not-italic relative shrink-0 text-[var(--color-text-primary)] text-[var(--font-size-body)] whitespace-nowrap">
          <p className="leading-[1.45]">{labelText}</p>
        </div>
        <div className="flex flex-row items-center self-stretch">
          <div className="content-stretch flex h-full items-center justify-center pl-[var(--spacing-4)] pt-[2px] relative shrink-0">
            <div className="relative shrink-0 size-[var(--spacing-12)]">
              {/* [icon-help] */}
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
        <div className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-disabled)] border-solid content-stretch flex gap-[var(--spacing-4)] h-[32px] items-start overflow-clip px-[var(--spacing-8)] py-[var(--spacing-6)] relative rounded-[var(--radius-md)] shrink-0 w-full">
          <div className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] min-w-px not-italic relative text-[var(--color-text-placeholder)] text-[var(--font-size-body)]">
            <p className="leading-[1.45]">{placeholder}</p>
          </div>
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 1">
            {/* [icon-right-1-default] */}
          </div>
        </div>
      </div>
    </div>
  );
}
