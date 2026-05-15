// @ts-expect-error - TypeScript module resolution issue, but 'react' is used in other components
import React from 'react';

// Import SVG icons as React components using Vite
import MaximizeArrowIcon from '../../../assets/icon-set/Maximize arrow.svg?react';
import CalendarIcon from '../../../assets/icon-set/Calendar.svg?react';

// Types for sub-components
export interface DropdownNormalProps {
  className?: string;
  value?: boolean;
}

export interface DropdownSingleLineProps {
  className?: string;
  icon?: boolean;
  selected?: boolean;
  text?: string;
}

export interface DropdownDoubleLineProps {
  className?: string;
  description?: string;
  icon?: boolean;
  selected?: boolean;
  text?: string;
}

export interface DropdownLoadingProps {
  className?: string;
}

// Dropdown List Container Props
export interface DropdownListContainerProps {
  className?: string;
  children?: React.ReactNode;
}

// Expanded Dropdown Props
export interface DropdownExpandedProps {
  className?: string;
  options?: string[];
  value?: string;
  expanded?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

// Expanded Dropdown with Icon Props
export interface DropdownExpandedWithIconProps {
  className?: string;
  options?: Array<{ text: string; description?: string }>;
  value?: string;
  expanded?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  iconCheck?: React.ReactNode;
  selected?: number;
}

// Main component props
export interface DropdownProps {
  className?: string;
  text?: string;
  options?: string[];
  value?: string;
  dateDropdown?: boolean;
}

// Sub-components
export const DropdownNormal: React.FC<DropdownNormalProps> = ({ className, value = false }) => {
  const isValue = value;
  const baseClass = 'content-stretch flex flex-col items-start relative w-[270px]';

  return (
    <div
      className={className || baseClass}
      style={{ fontFamily: 'var(--font-family-base)' }}
    >
      <div
        className="content-stretch flex flex-col items-center relative shrink-0 w-full"
        data-name="Textfield"
      >
        <div
          className="content-stretch flex gap-[4px] h-[32px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 w-full"
          style={{
            backgroundColor: 'var(--color-bg-white-opaque)',
            border: 'var(--border-width-thin) solid var(--color-bg-disabled)',
          }}
          data-name="Box"
        >
          <div className="h-full relative shrink-0 w-[16px]" data-name="icon left">
            [dropdown-icon-left]
          </div>
          <div
            className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-w-px not-italic relative"
            style={{
              color: isValue ? 'var(--color-text-primary)' : 'var(--color-text-placeholder)',
              fontSize: 'var(--font-size-body)',
              fontFamily: 'var(--font-family-base)',
            }}
            data-name="Text"
          >
            <p
              style={{
                lineHeight: 'var(--line-height-default)',
              }}
            >
              {isValue ? '{อมรัตน์ เมืองทองงาม}' : '--- Select ผู้บริหาร ---'}
            </p>
          </div>
          <div className="h-full relative shrink-0 w-[16px]" data-name="icon right 1">
            <MaximizeArrowIcon className="w-4 h-4" />
          </div>
        </div>
        <div
          className="content-stretch flex gap-[4px] items-start min-h-[18px] pt-px relative shrink-0 w-full"
          data-name="Description"
        >
          <p
            className="flex-[1_0_0] not-italic relative"
            style={{
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-small)',
              lineHeight: 'var(--line-height-default)',
              fontFamily: 'var(--font-family-base)',
            }}
            data-name="Text"
          >
            เลือกเฉพาะสายตรงเท่านั้น
          </p>
        </div>
      </div>
    </div>
  );
};

export const DropdownSingleLine: React.FC<DropdownSingleLineProps> = ({
  className,
  icon = false,
  selected = false,
  text = 'สุนัย ใจงาม',
}) => {
  const isIcon = icon;
  const isSelectedAndIcon = selected && icon;
  const isSelectedAndNotIcon = selected && !icon;

  return (
    <div
      className={`content-stretch flex items-center px-[4px] py-[6px] relative w-[228px] ${
        isSelectedAndNotIcon ? 'gap-[4px]' : isIcon ? 'gap-[8px]' : ''
      }`}
      style={{ fontFamily: 'var(--font-family-base)' }}
    >
      {!icon && (
        <p
          className="flex-[1_0_0] leading-[1.45] min-w-px not-italic overflow-hidden relative"
          style={{
            color: 'var(--color-text-primary)',
            fontSize: 'var(--font-size-body)',
            fontFamily: 'var(--font-family-base)',
            fontWeight: 'var(--font-weight-regular)',
          }}
        >
          {text}
        </p>
      )}

      {isIcon && (
        <>
          <div
            className="relative rounded-[40px] shrink-0 size-[24px]"
            style={{
              backgroundColor: 'var(--color-bg-tag-selected)',
              color: 'var(--color-text-primary)',
              fontFamily: 'var(--font-family-base)',
            }}
            data-name="Icon"
          >
            <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-1/2 -translate-y-1/2">
              [dropdown-single-icon]
            </div>
          </div>
          <p
            className="flex-[1_0_0] leading-[1.45] min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis whitespace-nowrap"
            style={{
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-body)',
              fontFamily: 'var(--font-family-base)',
              fontWeight: 'var(--font-weight-regular)',
            }}
          >
            {text}
          </p>
        </>
      )}

      {selected && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Approve">
          <div className="absolute bottom-[20.83%] left-[16.67%] right-[16.67%] top-[25%]">
            [dropdown-checkmark-icon]
          </div>
        </div>
      )}
    </div>
  );
};

export const DropdownDoubleLine: React.FC<DropdownDoubleLineProps> = ({
  className,
  description = '{บริษัทแม่, บริษัทร่วม, กลุ่มผู้ถือหุ้นปัจจุบัน}',
  icon = false,
  selected = false,
  text = '{สุนัย ใจงาม}',
}) => {
  const isIcon = icon;
  const isNotSelectedAndIcon = !selected && icon;
  const isSelectedAndIcon = selected && icon;
  const isSelectedAndNotIcon = selected && !icon;

  return (
    <div
      className={`content-stretch flex items-center px-[4px] py-[6px] relative w-[224px] ${
        isIcon ? 'gap-[8px]' : 'gap-[4px]'
      }`}
      style={{ fontFamily: 'var(--font-family-base)' }}
    >
      {!icon && (
        <div
          className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[1.45] min-w-px not-italic relative"
          style={{ fontWeight: 'var(--font-weight-regular)' }}
        >
          <p
            className="relative shrink-0 text-[14px] w-full"
            style={{
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-body)',
              fontFamily: 'var(--font-family-base)',
            }}
            data-name="Text"
          >
            {text}
          </p>
          <p
            className={`relative shrink-0 text-[10px] w-full ${isNotSelectedAndIcon ? '' : 'h-[39px]'}`}
            style={{
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-small)',
              fontFamily: 'var(--font-family-base)',
            }}
            data-name="Text"
          >
            {description}
          </p>
        </div>
      )}

      {isIcon && (
        <>
          <div
            className="relative rounded-[40px] shrink-0 size-[24px]"
            style={{
              backgroundColor: 'var(--color-bg-tag-selected)',
              color: 'var(--color-text-primary)',
              fontFamily: 'var(--font-family-base)',
            }}
            data-name="Icon"
          >
            <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-1/2 -translate-y-1/2">
              [dropdown-double-icon]
            </div>
          </div>
          <div
          className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[1.45] min-w-px not-italic relative"
          style={{ fontWeight: 'var(--font-weight-regular)' }}
        >
            <p
              className="relative shrink-0 text-[14px] w-full"
              style={{
                color: 'var(--color-text-primary)',
                fontSize: 'var(--font-size-body)',
                fontFamily: 'var(--font-family-base)',
              }}
              data-name="Text"
            >
              {text}
            </p>
            {isNotSelectedAndIcon && (
              <p className="relative shrink-0 text-[10px] w-full">
                {description}
              </p>
            )}
            {isSelectedAndIcon && (
              <p className="overflow-hidden relative shrink-0 text-[10px] text-ellipsis w-full whitespace-nowrap">
                {description}
              </p>
            )}
          </div>
        </>
      )}

      {selected && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Approve">
          <div className="absolute bottom-[20.83%] left-[16.67%] right-[16.67%] top-[25%]">
            [dropdown-checkmark-icon]
          </div>
        </div>
      )}
    </div>
  );
};

export const DropdownLoading: React.FC<DropdownLoadingProps> = ({ className }) => {
  return (
    <div
      className={className || 'content-stretch flex gap-[8px] items-center px-[4px] py-[6px] relative w-[228px]'}
      style={{ fontFamily: 'var(--font-family-base)' }}
      data-name="Dropdown / Loading"
    >
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Loading">
        <div className="absolute inset-[8.33%]">
          <div className="absolute inset-[0] top-[36.31%]">
            [spinner-icon]
          </div>
        </div>
      </div>
      <p
        className="flex-[1_0_0] leading-[1.45] min-w-px not-italic overflow-hidden relative"
        style={{
          color: 'var(--color-text-placeholder)',
          fontSize: 'var(--font-size-body)',
          fontFamily: 'var(--font-family-base)',
          fontWeight: 'var(--font-weight-regular)',
        }}
      >
        กำลังโหลดข้อมูล...
      </p>
    </div>
  );
};

// Dropdown List Container
export const DropdownListContainer: React.FC<DropdownListContainerProps> = ({ className, children }) => {
  return (
    <div
      className={
        className ||
        'bg-white border border-[rgba(0,0,0,0.1)] border-solid content-stretch flex flex-col items-start overflow-clip p-[4px] relative rounded-[4px] shadow-[0px_0px_8px_0px_rgba(0,0,0,0.1)]'
      }
      data-name="List"
    >
      {children}
    </div>
  );
};

// Expanded Dropdown
export const DropdownExpanded: React.FC<DropdownExpandedProps> = ({
  className,
  options = [],
  value,
  expanded = false,
  iconLeft,
  iconRight,
}) => {
  return (
    <div className={className || 'relative'}>
      {/* Trigger Button */}
      <div
        className="bg-[rgba(255,255,255,0.96)] border border-[rgba(0,0,0,0.1)] border-solid content-stretch flex gap-[4px] h-[32px] items-center justify-between overflow-clip px-[8px] py-[6px] relative rounded-[4px] cursor-pointer"
        data-name="Dropdown Trigger"
      >
        {iconLeft ? (
          <div className="relative shrink-0 size-[16px]">{iconLeft}</div>
        ) : (
          <div className="relative shrink-0 size-[16px]" data-placeholder="icon-left">
            [icon-left]
          </div>
        )}
        <div
          className="flex flex-col justify-center leading-[0] not-italic relative shrink-0"
          style={{
            color: 'var(--color-text-primary)',
            fontSize: 'var(--font-size-body)',
            fontFamily: 'var(--font-family-base)',
          }}
        >
          <p style={{ lineHeight: 'var(--line-height-default)' }}>{value || '{Placeholder}'}</p>
        </div>
        {iconRight ? (
          <div className="relative shrink-0 size-[16px]">{iconRight}</div>
        ) : (
          <div className="relative shrink-0 size-[16px]" data-placeholder="chevron-icon">
            <MaximizeArrowIcon className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Expanded List Container */}
      {expanded && (
        <DropdownListContainer className="mt-1">
          {options.map((option, index) => (
            <div
              key={index}
              className="content-stretch flex items-center px-[4px] py-[6px] relative"
              data-name="List Item"
            >
              <p
                className="flex-[1_0_0] font-['Sarabun:Regular',sans-serif] leading-[1.45] min-w-px not-italic relative text-[#212121] text-[14px]"
              >
                {option}
              </p>
            </div>
          ))}
        </DropdownListContainer>
      )}
    </div>
  );
};

// Expanded Dropdown with Icon
export const DropdownExpandedWithIcon: React.FC<DropdownExpandedWithIconProps> = ({
  className,
  options = [],
  value,
  expanded = false,
  iconLeft,
  iconRight,
  iconCheck,
  selected,
}) => {
  return (
    <div className={className || 'relative'}>
      {/* Trigger Button */}
      <div
        className="bg-[rgba(255,255,255,0.96)] border border-[rgba(0,0,0,0.1)] border-solid content-stretch flex gap-[4px] h-[32px] items-center justify-between overflow-clip px-[8px] py-[6px] relative rounded-[4px] cursor-pointer"
        data-name="Dropdown Trigger"
      >
        {iconLeft ? (
          <div className="relative shrink-0 size-[16px]">{iconLeft}</div>
        ) : (
          <div className="relative shrink-0 size-[16px]" data-placeholder="icon-left">
            [icon-left]
          </div>
        )}
        <div
          className="flex flex-col justify-center leading-[0] not-italic relative shrink-0"
          style={{
            color: 'var(--color-text-primary)',
            fontSize: 'var(--font-size-body)',
            fontFamily: 'var(--font-family-base)',
          }}
        >
          <p style={{ lineHeight: 'var(--line-height-default)' }}>{value || '{Placeholder}'}</p>
        </div>
        {iconRight ? (
          <div className="relative shrink-0 size-[16px]">{iconRight}</div>
        ) : (
          <div className="relative shrink-0 size-[16px]" data-placeholder="chevron-icon">
            <MaximizeArrowIcon className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Expanded List Container */}
      {expanded && (
        <DropdownListContainer className="mt-1">
          {options.map((option, index) => (
            <div
              key={index}
              className="content-stretch flex items-center px-[4px] py-[6px] relative"
              data-name="List Item"
            >
              <div className="content-stretch flex flex-[1_0_0] flex-col font-['Sarabun:Regular',sans-serif] gap-[4px] h-[39px] items-start justify-center leading-[1.45] min-w-px not-italic text-[#212121]">
                <p className="relative shrink-0 text-[14px] w-full">{option.text}</p>
                {option.description && (
                  <p className="relative shrink-0 text-[10px] w-full">{option.description}</p>
                )}
              </div>
              {selected === index &&
                (iconCheck ? (
                  <div className="overflow-clip relative shrink-0 size-[16px]">{iconCheck}</div>
                ) : (
                  <div className="overflow-clip relative shrink-0 size-[16px]" data-placeholder="checkmark">
                    [check]
                  </div>
                ))}
            </div>
          ))}
        </DropdownListContainer>
      )}
    </div>
  );
};

// Main Dropdown component (simple version)
export default function Dropdown({ className, text = '{Placeholder}', options = [], value, dateDropdown = false }: DropdownProps) {
  const IconComponent = dateDropdown ? CalendarIcon : MaximizeArrowIcon;

  return (
    <div className={className || 'relative'}>
      <div
        className="content-stretch flex gap-[4px] h-[32px] items-center justify-between overflow-clip px-[8px] py-[6px] relative rounded-[4px] cursor-pointer"
        style={{
          backgroundColor: 'var(--color-bg-white-opaque)',
          border: 'var(--border-width-thin) solid var(--color-bg-disabled)',
        }}
      >
        <div
          className="flex flex-col justify-center leading-[0] not-italic relative shrink-0"
          style={{
            color: 'var(--color-text-placeholder)',
            fontSize: 'var(--font-size-body)',
            fontFamily: 'var(--font-family-base)',
          }}
        >
          <p style={{ lineHeight: 'var(--line-height-default)' }}>
            {value || text}
          </p>
        </div>
        <div className="relative shrink-0 size-[16px]">
          <IconComponent className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
