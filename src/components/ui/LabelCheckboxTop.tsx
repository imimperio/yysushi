import React from 'react';

export type CheckboxItem = {
  label: string;
};

export interface LabelCheckboxTopProps {
  className?: string;
  labelText?: string;
  checkboxes?: CheckboxItem[];
}

export default function LabelCheckboxTop({
  className,
  labelText = 'ชื่อบริษัท',
  checkboxes = [
    { label: 'ให้หัวหน้า Approve' },
    { label: 'ให้หัวหน้าของหัวหน้า Approve' },
    { label: 'ให้หัวหน้าสูงสุด Approve' },
  ],
}: LabelCheckboxTopProps) {
  return (
    <div className={className || 'content-stretch flex flex-col gap-[var(--spacing-4)] items-start relative'}>
      <div className="content-stretch flex items-center justify-center relative shrink-0">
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
      <div className="content-stretch flex gap-[var(--spacing-8)] items-start relative shrink-0">
        {checkboxes.map((item, index) => (
          <div key={index} className="content-stretch flex gap-[var(--spacing-8)] items-center relative shrink-0">
            <div className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-primary-dark)] border-solid rounded-[var(--radius-md)] shrink-0 size-[var(--spacing-16)]" />
            <div className="flex flex-col font-[var(--font-family-base)] justify-center leading-[0] not-italic relative shrink-0 text-[var(--color-text-primary)] text-[var(--font-size-body)] whitespace-nowrap">
              <p className="leading-[1.45]">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
