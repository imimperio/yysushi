import React from 'react';
import PaginationButton from './PaginationButton';
import ButtonMore from './ButtonMore';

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
      className={className || 'content-stretch flex gap-[8px] items-center relative'}
      data-name="Pagination"
    >
      {/* Previous Arrow Button */}
      <PaginationButton
        className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-overlay-light)] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 size-[32px]"
        number={false}
        select={false}
        icon="[icon-arrow-left]"
      />

      {/* Selected Page (Current) */}
      <PaginationButton
        className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-primary-dark)] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 size-[32px]"
        number={true}
        select={true}
        icon={currentPage.toString()}
      />

      {/* Unselected Pages */}
      <PaginationButton
        className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-overlay-light)] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 size-[32px]"
        number={true}
        select={false}
        icon={(currentPage + 1).toString()}
      />
      <PaginationButton
        className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-overlay-light)] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 size-[32px]"
        number={true}
        select={false}
        icon={(currentPage + 2).toString()}
      />
      <PaginationButton
        className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-overlay-light)] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 size-[32px]"
        number={true}
        select={false}
        icon={(currentPage + 3).toString()}
      />

      {/* More Button (Ellipsis) */}
      <ButtonMore className="content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 size-[32px]" />

      {/* End Pages */}
      <PaginationButton
        className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-overlay-light)] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 size-[32px]"
        number={true}
        select={false}
        icon={(totalPages - 1).toString()}
      />
      <PaginationButton
        className="bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-overlay-light)] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 size-[32px]"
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
        className="bg-[var(--color-bg-white-opaque)] content-stretch flex h-[32px] items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0"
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
