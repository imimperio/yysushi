import React from 'react';

export interface LabelProps {
  className?: string;
  icon?: boolean;
  icon1?: React.ReactNode | null;
  primary?: boolean;
  text?: string;
}

export default function Label({
  className,
  icon = true,
  icon1 = null,
  primary = true,
  text = '{ชื่อบริษัท}',
}: LabelProps) {
  return (
    <div
      className={className || 'content-stretch flex items-center justify-center relative'}
      data-name="Label"
    >
      <div className="flex flex-col font-[var(--font-family-base)] justify-center leading-[0] not-italic relative shrink-0 text-[var(--color-text-primary)] text-[var(--font-size-body)] whitespace-nowrap">
        <p className="leading-[1.45]">{text}</p>
      </div>
      {primary && (
        <div className="flex flex-col font-[var(--font-family-base)] justify-center leading-[0] not-italic relative shrink-0 text-[var(--color-error)] text-[var(--font-size-body)] whitespace-nowrap">
          <p className="leading-[1.45]">*</p>
        </div>
      )}
      <div className="flex flex-row items-center self-stretch">
        {icon && (
          <div
            className="content-stretch flex h-full items-center justify-center pl-[var(--spacing-4)] pt-[2px] relative shrink-0"
            data-name="icon"
          >
            {icon1 || (
              <div className="relative shrink-0 size-[var(--spacing-12)]" data-name="Help">
                {/* [icon-help] */}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
