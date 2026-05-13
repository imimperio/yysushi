import React from 'react';

export interface PaginationButtonProps {
  className?: string;
  number?: boolean;
  select?: boolean;
  icon?: string;
}

export function PaginationButton({
  className,
  number = false,
  select = true,
  icon,
}: PaginationButtonProps) {
  const isSelectAndNumber = select && number;
  const isNotSelectAndNumber = !select && number;
  const isArrow = !number && !select;

  return (
    <div
      className={`bg-[var(--color-bg-white-opaque)] border border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] size-[32px] ${
        isSelectAndNumber
          ? 'border-[var(--color-primary-dark)]'
          : 'border-[var(--color-bg-overlay-light)]'
      } ${className || ''}`}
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
            {isNotSelectAndNumber ? '[number]' : '[number]'}
          </span>
        )}
      </div>
    </div>
  );
}

export interface ButtonMoreProps {
  className?: string;
}

export function ButtonMore({ className }: ButtonMoreProps) {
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

export interface PaginationProps {
  className?: string;
  currentPage?: number;
  totalPages?: number;
}

export default function Pagination({
  className,
  currentPage = 1,
  totalPages = 10,
}: PaginationProps) {
  return (
    <div
      className={className || 'content-stretch flex gap-[8px] items-center relative font-["Sarabun",sans-serif]'}
      data-name="Pagination"
    >
      {/* Previous Arrow Button */}
      <PaginationButton
        className="shrink-0"
        number={false}
        select={false}
        icon="[icon-arrow-left]"
      />

      {/* Selected Page (Current) */}
      <PaginationButton
        className="shrink-0"
        number={true}
        select={true}
        icon={currentPage.toString()}
      />

      {/* Unselected Pages */}
      <PaginationButton
        className="shrink-0"
        number={true}
        select={false}
        icon={(currentPage + 1).toString()}
      />
      <PaginationButton
        className="shrink-0"
        number={true}
        select={false}
        icon={(currentPage + 2).toString()}
      />
      <PaginationButton
        className="shrink-0"
        number={true}
        select={false}
        icon={(currentPage + 3).toString()}
      />

      {/* More Button (Ellipsis) */}
      <ButtonMore className="shrink-0" />

      {/* End Pages */}
      <PaginationButton
        className="shrink-0"
        number={true}
        select={false}
        icon={(totalPages - 1).toString()}
      />
      <PaginationButton
        className="shrink-0"
        number={true}
        select={false}
        icon={totalPages.toString()}
      />

      {/* Pages Button with Dropdown */}
      <div
        className="border border-[var(--color-bg-disabled)] border-solid content-stretch flex items-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0"
        data-name="Button"
      >
        <div className="content-stretch flex items-center px-[8px] relative shrink-0" data-name="Text Padding">
          <div
            className="flex flex-col font-['Sarabun',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[var(--color-text-primary)] text-[14px] text-center whitespace-nowrap"
            data-name="Text"
          >
            <p className="leading-[1.45]">
              {totalPages} / Pages
            </p>
          </div>
        </div>
        <div className="relative shrink-0 size-[16px]" data-name="Icon Right">
          {/* Icon placeholder */}
          <span className="text-[var(--color-text-disabled)]">[icon-chevron-down]</span>
        </div>
      </div>

      {/* Next Arrow Button */}
      <PaginationButton
        className="shrink-0"
        number={false}
        select={false}
        icon="[icon-arrow-right]"
      />

      {/* Page Dropdown Button */}
      <div
        className="border border-[var(--color-bg-disabled)] border-solid content-stretch flex items-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0"
        data-name="Button"
      >
        <div className="content-stretch flex items-center px-[8px] relative shrink-0" data-name="Text Padding">
          <div
            className="flex flex-col font-['Sarabun',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[var(--color-text-disabled)] text-center whitespace-nowrap"
            data-name="Text"
          >
            <p className="leading-[1.45]">Page Number</p>
          </div>
        </div>
        {/* Icon placeholder */}
        <span className="text-[var(--color-text-disabled)] mr-[8px]">[icon-chevron-down]</span>
      </div>
    </div>
  );
}
