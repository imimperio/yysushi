import React from 'react';

export type RadioItem = {
  label: string;
};

export interface LabelRadioButtonLeftProps {
  className?: string;
  labelText?: string;
  radios?: RadioItem[];
}

export default function LabelRadioButtonLeft({
  className,
  labelText = 'ชื่อบริษัท',
  radios = [
    { label: 'ให้หัวหน้า Approve' },
    { label: 'ให้หัวหน้าของหัวหน้า Approve' },
    { label: 'ให้หัวหน้าสูงสุด Approve' },
  ],
}: LabelRadioButtonLeftProps) {
  return (
    <div className={className || 'content-stretch flex flex-col gap-[var(--spacing-4)] items-start relative'}>
      <div className="content-stretch flex items-center relative shrink-0">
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
      <div className="content-stretch flex gap-[var(--spacing-8)] items-start pt-[var(--spacing-6)] relative shrink-0">
        {radios.map((item, index) => (
          <div key={index} className="content-stretch flex gap-[var(--spacing-8)] items-center relative shrink-0">
            <div className="relative shrink-0 size-[var(--spacing-16)]" data-name="Radio">
              {/* [icon-radio] */}
            </div>
            <div className="flex flex-col font-[var(--font-family-base)] justify-center leading-[0] not-italic relative shrink-0 text-[var(--color-text-primary)] text-[var(--font-size-body)] whitespace-nowrap">
              <p className="leading-[1.45]">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
