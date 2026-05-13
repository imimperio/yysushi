import React from 'react';

export type TextareaStatus = 'Default' | 'Active' | 'Error' | 'Disable' | 'View only';

export interface TextareaProps {
  className?: string;
  description?: string;
  description1?: boolean;
  leftIcon?: boolean;
  status?: TextareaStatus;
  text?: string;
  textLimit?: boolean;
  value?: boolean;
}

export default function Textarea({
  className,
  description = '{คำขยาย หรือ Error}',
  description1 = true,
  leftIcon = true,
  status = 'Default',
  text = '{Placeholder}',
  textLimit = true,
  value = false,
}: TextareaProps) {
  const isActive = status === 'Active';
  const isActiveAndNotValue = status === 'Active' && !value;
  const isActiveAndValue = status === 'Active' && value;
  const isActiveOrError = ['Active', 'Error'].includes(status);
  const isDefaultAndNotValue = status === 'Default' && !value;
  const isDefaultAndValue = status === 'Default' && value;
  const isDisable = status === 'Disable';
  const isDisableAndNotValue = status === 'Disable' && !value;
  const isDisableAndValue = status === 'Disable' && value;
  const isErrorAndNotValue = status === 'Error' && !value;
  const isErrorAndValue = status === 'Error' && value;
  const isNotValueAndIsViewOnlyOrDisable = !value && ['View only', 'Disable'].includes(status);
  const isViewOnlyAndNotValue = status === 'View only' && !value;
  const isViewOnlyAndValue = status === 'View only' && value;

  return (
    <div
      className={
        className ||
        `content-stretch flex flex-col items-center relative w-[180px] ${isErrorAndNotValue || isViewOnlyAndValue ? '' : 'h-[98px]'}`
      }
    >
      <div
        className={`content-stretch flex gap-[var(--spacing-4)] items-start px-[var(--spacing-8)] py-[var(--spacing-6)] relative w-full ${
          isViewOnlyAndValue
            ? 'bg-[var(--color-bg-white-opaque)] border-[var(--color-bg-disabled)] border-b border-solid h-[80px] shrink-0'
            : isDisable
            ? 'bg-[var(--color-bg-disabled)] flex-[1_0_0] min-h-px rounded-[var(--radius-md)]'
            : isErrorAndNotValue
            ? 'bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-disabled)] border-solid h-[80px] rounded-[var(--radius-md)] shrink-0'
            : isViewOnlyAndNotValue
            ? 'bg-[var(--color-bg-white-opaque)] border-[var(--color-bg-disabled)] border-b border-solid flex-[1_0_0] min-h-px'
            : 'bg-[var(--color-bg-white-opaque)] border border-[var(--color-bg-disabled)] border-solid flex-[1_0_0] min-h-px rounded-[var(--radius-md)]'
        }`}
      >
        {(status === 'Default' || isViewOnlyAndValue || isDisableAndValue) && leftIcon && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon left">
            {/* [icon-left-default] */}
          </div>
        )}
            {/* Icon placeholder */}
          </div>
        )}
        {isActiveOrError && (
          <div
            className={`absolute bottom-[-1px] h-[2px] left-[-1px] right-[-1px] ${
              status === 'Error' ? 'bg-[var(--color-error)]' : 'bg-[var(--color-primary-dark)]'
            }`}
            data-name="Bold Line"
          />
        )}
        {isActiveOrError && leftIcon && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon left">
            {/* [icon-left-active] */}
          </div>
        )}
            {/* Icon placeholder */}
          </div>
        )}
        {value && (
          <>
            <div className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] not-italic relative text-[var(--color-text-primary)] text-[var(--font-size-body)]">
              <p className="leading-[1.45]">{text}</p>
            </div>
            <div className={`absolute size-[10px] ${isDisableAndValue ? 'bottom-0 right-0' : isViewOnlyAndValue ? 'bottom-[-1px] right-0' : value && ['Active', 'Error'].includes(status) ? 'bottom-0 right-[-1px]' : 'bottom-[-1px] right-[-1px]'}`} data-name="Expand">
              {/* [icon-expand] */}
            </div>
          </>
        )}
        {!value && ['Default', 'Active', 'Error'].includes(status) && (
          <div className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] not-italic relative text-[var(--color-text-placeholder)] text-[var(--font-size-body)]">
            <p className="leading-[1.45]">{text}</p>
          </div>
        )}
        {!value && ['Default', 'Active'].includes(status) && (
          <div className="absolute right-[-1px] size-[10px]" data-name="Expand">
            {/* [icon-expand] */}
          </div>
        )}
        {isNotValueAndIsViewOnlyOrDisable && leftIcon && (
          <div className="h-full relative shrink-0 w-[var(--spacing-16)]" data-name="icon left">
            {/* [icon-left-disabled] */}
          </div>
        )}
            {/* Icon placeholder */}
          </div>
        )}
        {isNotValueAndIsViewOnlyOrDisable && (
          <>
            <div className="flex flex-[1_0_0] flex-col font-[var(--font-family-base)] justify-center leading-[0] not-italic relative text-[var(--color-text-placeholder)] text-[var(--font-size-body)]">
              <p className="leading-[1.45]">{text}</p>
            </div>
            <div className={`absolute right-0 size-[10px] ${isDisableAndNotValue ? 'bottom-0' : 'bottom-[-1px]'}`} data-name="Expand">
              {/* [icon-expand] */}
            </div>
          </>
        )}
      </div>
      {['Default', 'Active', 'Disable'].includes(status) || isErrorAndValue ? (
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Underline Detail">
          <div
            className={`content-stretch flex flex-[1_0_0] items-start min-h-[18px] min-w-px pt-px relative ${
              isErrorAndValue
                ? 'font-[var(--font-family-base)] gap-[var(--spacing-4)] justify-end leading-[1.45] not-italic text-[var(--font-size-small)]'
                : isActiveAndValue
                ? 'font-[var(--font-family-base)] gap-[var(--spacing-4)] leading-[1.45] not-italic text-[var(--color-text-primary)] text-[var(--font-size-small)]'
                : isDefaultAndValue
                ? 'justify-end'
                : isDisable
                ? 'font-[var(--font-family-base)] gap-[var(--spacing-4)] justify-end leading-[1.45] not-italic text-[var(--font-size-small)] text-[var(--color-text-disabled)]'
                : 'font-[var(--font-family-base)] gap-[var(--spacing-4)] justify-end leading-[1.45] not-italic text-[var(--color-text-primary)] text-[var(--font-size-small)]'
            }`}
            data-name="Description"
          >
            {(isDefaultAndNotValue || isActive || isDisable) && description1 && (
              <p className="flex-[1_0_0] min-w-px relative">{description}</p>
            )}
            {(isDefaultAndNotValue || isActive || isDisable) && textLimit && (
              <p className="relative shrink-0 whitespace-nowrap">0/200</p>
            )}
            {isDefaultAndValue && description1 && (
              <p className="flex-[1_0_0] font-[var(--font-family-base)] leading-[1.45] min-w-px not-italic relative text-[var(--color-text-primary)] text-[var(--font-size-small)]">
                {description}
              </p>
            )}
            {isErrorAndValue && description1 && (
              <p className="flex-[1_0_0] min-w-px relative text-[var(--color-error)]">{description}</p>
            )}
            {isErrorAndValue && textLimit && (
              <p className="relative shrink-0 text-[var(--color-text-primary)] whitespace-nowrap">0/200</p>
            )}
          </div>
          {isDefaultAndValue && (
            <div className="content-stretch flex items-start min-h-[18px] pt-px relative shrink-0" data-name="Text Limit">
              {textLimit && (
                <p className="font-[var(--font-family-base)] leading-[1.45] not-italic relative shrink-0 text-[var(--color-text-primary)] text-[var(--font-size-small)] whitespace-nowrap">
                  0/200
                </p>
              )}
            </div>
          )}
        </div>
      ) : status === 'View only' ? (
        <div className="content-stretch flex items-start min-h-[18px] pt-px relative shrink-0 w-full" data-name="Description">
          {description1 && (
            <p className="flex-[1_0_0] font-[var(--font-family-base)] leading-[1.45] min-w-px not-italic relative text-[var(--color-text-primary)] text-[var(--font-size-small)]">
              {description}
            </p>
          )}
        </div>
      ) : isErrorAndNotValue ? (
        <>
          <div className="absolute bottom-[19px] right-0 size-[10px]" data-name="Expand">
            {/* [icon-expand] */}
          </div>
          <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Underline Detail">
            <div className="content-stretch flex flex-[1_0_0] font-[var(--font-family-base)] gap-[var(--spacing-4)] items-start justify-end leading-[1.45] min-h-[18px] min-w-px not-italic pt-px relative text-[var(--font-size-small)]" data-name="Description">
              {description1 && <p className="flex-[1_0_0] min-w-px relative text-[var(--color-error)]">{description}</p>}
              {textLimit && <p className="relative shrink-0 text-[var(--color-text-primary)] whitespace-nowrap">0/200</p>}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
