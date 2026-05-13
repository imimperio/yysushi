import React from 'react';
import CheckboxElement, { CheckboxStatus, CheckboxValue, CheckboxElementProps } from './CheckboxElement';

export interface CheckboxProps {
  className?: string;
  status?: CheckboxStatus;
  text?: string;
  value?: CheckboxValue;
}

function CheckboxElementBase({
  className,
  status = 'Enable',
  value = 'Unchecked',
}: {
  className?: string;
  status?: CheckboxStatus;
  value?: CheckboxValue;
}) {
  const isUncheckedAndDisable = value === 'Unchecked' && status === 'Disable';
  const isUncheckedAndError = value === 'Unchecked' && status === 'Error';

  return (
    <div
      className={className || `border border-solid rounded-[4px] size-[16px] ${
        isUncheckedAndDisable
          ? 'bg-[var(--color-bg-gray-medium)] border-[var(--color-bg-disabled)]'
          : isUncheckedAndError
          ? 'bg-[var(--color-bg-white-opaque)] border-[var(--color-error)]'
          : 'bg-[var(--color-bg-white-opaque)] border-[var(--color-primary-dark)]'
      }`}
    />
  );
}

export default function Checkbox({
  className,
  status = 'Enable',
  text = '{ส่ง approve}',
  value = 'Unchecked',
}: CheckboxProps) {
  const isDisable = status === 'Disable';
  const isError = status === 'Error';

  return (
    <div className={className || 'content-stretch flex gap-[var(--spacing-8)] items-center relative'}>
      <CheckboxElementBase
        className={`border border-solid rounded-[4px] shrink-0 size-[16px] ${
          isError
            ? 'bg-[var(--color-bg-white-opaque)] border-[var(--color-error)]'
            : isDisable
            ? 'bg-[var(--color-bg-gray-medium)] border-[var(--color-bg-disabled)]'
            : 'bg-[var(--color-bg-white-opaque)] border-[var(--color-primary-dark)]'
        }`}
        status={isError ? 'Error' : isDisable ? 'Disable' : undefined}
        value={value}
      />
      {['Enable', 'Error'].includes(status) && (
        <div
          className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-[var(--color-text-primary)] text-[14px] whitespace-nowrap"
          style={{ fontFamily: 'var(--font-family-base)' }}
        >
          <p className="leading-[var(--line-height-default)]">{text}</p>
        </div>
      )}
      {isDisable && (
        <div
          className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-[var(--color-text-placeholder)] text-[14px] whitespace-nowrap"
          style={{ fontFamily: 'var(--font-family-base)' }}
        >
          <p className="leading-[var(--line-height-default)]">{text}</p>
        </div>
      )}
    </div>
  );
}
