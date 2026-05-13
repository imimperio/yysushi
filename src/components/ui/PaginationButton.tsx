import React from 'react';

export interface PaginationButtonProps {
  className?: string;
  number?: boolean;
  select?: boolean;
  icon?: string;
}

export default function PaginationButton({
  className,
  number = true,
  select = false,
  icon,
}: PaginationButtonProps) {
  const isArrow = !number && !select;
  const isSelectedNumber = number && select;
  const isUnselectedNumber = number && !select;

  return (
    <div
      className={className || `bg-[var(--color-bg-white-opaque)] border border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] size-[32px] ${
        isSelectedNumber
          ? 'border-[var(--color-primary-dark)]'
          : 'border-[var(--color-bg-overlay-light)]'
      }`}
      data-name="Pagination-Button"
    >
      <div
        className="relative shrink-0 flex items-center justify-center"
        data-name="Icon"
      >
        {/* Icon placeholder - replace with actual icon component when available */}
        {icon ? (
          <span className="text-[var(--color-text-primary)] text-[14px] font-['Sarabun',sans-serif] leading-[1.45]">
            {icon}
          </span>
        ) : isArrow ? (
          <span className="text-[var(--color-text-primary)]">[icon-arrow]</span>
        ) : (
          <span className="text-[var(--color-text-primary)] text-[14px] font-['Sarabun',sans-serif] leading-[1.45]">
            {isUnselectedNumber ? '[number]' : '[number]'}
          </span>
        )}
      </div>
    </div>
  );
}
