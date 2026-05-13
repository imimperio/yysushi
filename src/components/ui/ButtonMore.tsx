import React from 'react';

export interface ButtonMoreProps {
  className?: string;
}

export default function ButtonMore({ className }: ButtonMoreProps) {
  return (
    <div
      className={className || 'content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] size-[32px]'}
      data-name="Button/More"
    >
      <div className="flex gap-[4px]" data-name="Dots">
        <div className="w-[2px] h-[2px] rounded-full bg-[var(--color-text-disabled)]"></div>
        <div className="w-[2px] h-[2px] rounded-full bg-[var(--color-text-disabled)]"></div>
        <div className="w-[2px] h-[2px] rounded-full bg-[var(--color-text-disabled)]"></div>
      </div>
    </div>
  );
}
