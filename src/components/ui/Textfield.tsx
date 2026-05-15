import React from 'react';

export type TextfieldStatus =
  | 'Default'
  | 'Active'
  | 'Error'
  | 'Disable'
  | 'View only'
  | 'Notice'
  | 'Notice Disable';

export interface TextfieldProps {
  className?: string;
  description?: string;
  description1?: boolean;
  download?: boolean;
  iconRight3?: boolean;
  iconRight4?: boolean;
  leftIcon?: boolean;
  status?: TextfieldStatus;
  text?: string;
  value?: boolean;
}

export default function Textfield({
  className,
  description = '{คำขยาย หรือ Error}',
  description1 = true,
  download = true,
  iconRight3 = true,
  iconRight4 = false,
  leftIcon = true,
  status = 'Default',
  text = '{Placeholder}',
  value = false,
}: TextfieldProps) {
  const isActive = status === 'Active';
  const isActiveOrError = ['Active', 'Error'].includes(status);
  const isDefault = status === 'Default';
  const isError = status === 'Error';
  const isNotice = status === 'Notice';
  const isNoticeDisable = status === 'Notice Disable';
  const isViewOnly = status === 'View only';
  const isDisable = status === 'Disable';
  const isNoticeAndValue = status === 'Notice' && value;
  const isNoticeAndNotValue = status === 'Notice' && !value;
  const isNoticeDisableAndValue = status === 'Notice Disable' && value;
  const isNoticeDisableAndNotValue = status === 'Notice Disable' && !value;
  const isViewOnlyAndValue = status === 'View only' && value;
  const isViewOnlyAndNotValue = status === 'View only' && !value;
  const isDisableAndValue = status === 'Disable' && value;
  const isDisableAndNotValue = status === 'Disable' && !value;
  const isErrorAndValue = status === 'Error' && value;
  const isErrorAndNotValue = status === 'Error' && !value;
  const isActiveAndValue = status === 'Active' && value;
  const isActiveAndNotValue = status === 'Active' && !value;
  const isNotValueAndIsNoticeDisableOrViewOnly =
    !value && ['Notice Disable', 'View only'].includes(status);

  return (
    <div className={className || 'content-stretch flex flex-col items-center relative w-[180px]'}>
      <div
        className={
          'content-stretch flex gap-[var(--spacing-4)] h-[32px] items-start px-[var(--spacing-8)] py-[var(--spacing-6)] relative shrink-0 w-full ' +
          (status === 'Disable'
            ? 'bg-[var(--color-bg-disabled)] rounded-[var(--radius-md)]'
            : status === 'View only'
              ? 'bg-[var(--color-bg-white-opaque)] border-[var(--color-bg-disabled)] border-b border-solid'
              : isNoticeDisable
                ? 'bg-[var(--color-bg-notice)] rounded-[var(--radius-md)]'
                : status === 'Notice'
                  ? 'bg-[var(--color-bg-notice)] border border-[var(--color-bg-disabled)] border-solid rounded-[var(--radius-md)]'
                  : 'bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-disabled)] border-solid rounded-[var(--radius-md)]')
        }
      >
        {(['Default', 'Notice'].includes(status) || isViewOnlyAndValue) && leftIcon && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon left">
            {/* [icon-left-default] */}
          </div>
        )}
        {isActiveOrError && (
          <div
            className={`absolute bottom-[-1px] h-[2px] left-[-1px] right-[-1px] ${isError ? 'bg-[var(--color-error)]' : 'bg-[var(--color-primary-dark)]'}`}
            data-name="Bold Line"
          />
        )}
        {isActiveOrError && leftIcon && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon left">
            {/* [icon-left-active] */}
          </div>
        )}
        {value && ['Default', 'Notice', 'Active', 'View only', 'Error'].includes(status) && (
          <div
            className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] min-w-px not-italic relative text-[var(--color-text-primary)] text-[var(--font-size-body)]"
            data-name="text"
          >
            <p className="leading-[1.45]">{text}</p>
          </div>
        )}
        {!value && ['Default', 'Notice', 'Active', 'Error'].includes(status) && (
          <div
            className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] min-w-px not-italic relative text-[var(--color-text-placeholder)] text-[var(--font-size-body)]"
            data-name="text"
          >
            <p className="leading-[1.45]">{text}</p>
          </div>
        )}
        {(isDefault || isNoticeAndNotValue || isErrorAndNotValue || isViewOnlyAndValue) && iconRight3 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 1">
            {/* [icon-right-1-default] */}
          </div>
        )}
        {(isDefault || isNoticeAndNotValue || isErrorAndNotValue || isViewOnlyAndValue) && iconRight4 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 2">
            {/* [icon-right-2-default] */}
          </div>
        )}
        {(isActive || isNoticeAndValue || isErrorAndValue) && iconRight3 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 1">
            {/* [icon-right-1-active] */}
          </div>
        )}
        {(isActive || isNoticeAndValue || isErrorAndValue) && iconRight4 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 2">
            {/* [icon-right-2-active] */}
          </div>
        )}
        {(isNoticeDisable || isViewOnlyAndNotValue) && leftIcon && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon left">
            {/* [icon-left-disabled] */}
          </div>
        )}
        {isNotValueAndIsNoticeDisableOrViewOnly && (
          <div className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] min-w-px not-italic relative text-[var(--color-text-placeholder)] text-[var(--font-size-body)]">
            <p className="leading-[1.45]">{text}</p>
          </div>
        )}
        {isNotValueAndIsNoticeDisableOrViewOnly && iconRight3 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 1">
            {/* [icon-right-1-default] */}
          </div>
        )}
        {isNotValueAndIsNoticeDisableOrViewOnly && iconRight4 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 2">
            {/* [icon-right-2-default] */}
          </div>
        )}
        {isDisableAndNotValue && leftIcon && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon left">
            {/* [icon-left-disabled] */}
          </div>
        )}
        {isDisableAndNotValue && (
          <div className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] min-w-px not-italic relative text-[var(--color-text-placeholder)] text-[var(--font-size-body)]">
            <p className="leading-[1.45]">{text}</p>
          </div>
        )}
        {isDisableAndNotValue && iconRight3 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 1">
            {/* [icon-right-1-disabled] */}
          </div>
        )}
        {isDisableAndNotValue && iconRight4 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 2">
            {/* [icon-right-2-disabled] */}
          </div>
        )}
        {isNoticeDisableAndValue && (
          <div className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] min-w-px not-italic relative text-[var(--font-size-body)] text-[var(--color-text-disabled)]">
            <p className="leading-[1.45]">{text}</p>
          </div>
        )}
        {isNoticeDisableAndValue && iconRight3 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 1">
            {/* [icon-right-1-disabled] */}
          </div>
        )}
        {isNoticeDisableAndValue && iconRight4 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 2">
            {/* [icon-right-2-disabled] */}
          </div>
        )}
        {isDisableAndValue && leftIcon && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon left">
            {/* [icon-left-disabled] */}
          </div>
        )}
        {isDisableAndValue && (
          <div className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] min-w-px not-italic relative text-[var(--color-text-primary)] text-[var(--font-size-body)]">
            <p className="leading-[1.45]">{text}</p>
          </div>
        )}
        {isDisableAndValue && iconRight3 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 1">
            {/* [icon-right-1-disabled] */}
          </div>
        )}
        {isDisableAndValue && iconRight4 && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon right 2">
            {/* [icon-right-2-disabled] */}
          </div>
        )}
      </div>
      <div
        className="content-stretch flex gap-[var(--spacing-4)] items-start min-h-[18px] pt-px relative shrink-0 w-full"
        data-name="Description"
      >
        {(!value ||
          ['Default', 'Notice', 'Notice Disable', 'Active', 'View only', 'Error'].includes(
            status,
          )) &&
          download && (
            <div
              className="content-stretch flex gap-[var(--spacing-4)] items-center relative shrink-0"
              data-name="MinorAction"
            >
              <div className="overflow-clip relative shrink-0 size-[var(--spacing-12)]" data-name="Download">
                {/* [icon-download] */}
              </div>
              <p className="font-[var(--font-family-base)] leading-[1.45] not-italic relative shrink-0 text-[var(--color-link)] text-[var(--font-size-small)] whitespace-nowrap">
                ดาวน์โหลดไฟล์
              </p>
            </div>
          )}
        {['Default', 'Notice', 'Active', 'View only'].includes(status) && description1 && (
          <p className="flex-[1_0_0] font-[var(--font-family-base)] leading-[1.45] min-w-px not-italic relative text-[var(--color-text-primary)] text-[var(--font-size-small)]">
            {description}
          </p>
        )}
        {(isNoticeDisable || isDisableAndNotValue) && description1 && (
          <p className="flex-[1_0_0] font-[var(--font-family-base)] leading-[1.45] min-w-px not-italic relative text-[var(--font-size-small)] text-[var(--color-text-disabled)]">
            {description}
          </p>
        )}
        {isError && description1 && (
          <p className="flex-[1_0_0] font-[var(--font-family-base)] leading-[1.45] min-w-px not-italic relative text-[var(--color-error)] text-[var(--font-size-small)]">
            {description}
          </p>
        )}
        {isDisableAndValue && description1 && (
          <p className="flex-[1_0_0] font-[var(--font-family-base)] leading-[1.45] min-w-px not-italic relative text-[var(--font-size-small)] text-[var(--color-text-disabled)]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
