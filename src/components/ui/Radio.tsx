import React from 'react';
import RadiobuttonElement, { RadioStatus, RadiobuttonElementProps } from './RadiobuttonElement';

export interface RadioButtonProps {
  className?: string;
  status?: RadioStatus;
  text?: string;
  checked?: boolean;
}

function RadiobuttonElementBase({
  className,
  checked = false,
  status = 'Enable',
}: {
  className?: string;
  checked?: boolean;
  status?: RadioStatus;
}) {
  const isFalseAndDisable = checked === false && status === 'Disable';
  const isFalseAndError = checked === false && status === 'Error';

  return (
    <div className={className || 'relative size-[16px]'}>
      {/* Radio button outer circle */}
      <div
        className={`absolute inset-[1px] rounded-full border-2 border-solid ${
          isFalseAndError
            ? 'bg-[var(--color-bg-white-opaque)] border-[var(--color-error)]'
            : isFalseAndDisable
            ? 'bg-[var(--color-bg-gray-medium)] border-[var(--color-bg-disabled)]'
            : 'bg-[var(--color-bg-white-opaque)] border-[var(--color-primary-dark)]'
        }`}
      />
    </div>
  );
}

export default function RadioButton({
  className,
  status = 'Enable',
  text = '{ส่ง approve}',
  checked = false,
}: RadioButtonProps) {
  const isDisable = status === 'Disable';
  const isError = status === 'Error';

  return (
    <div className={className || 'content-stretch flex gap-[var(--spacing-8)] items-center relative'}>
      <RadiobuttonElementBase
        className="relative shrink-0 size-[16px]"
        checked={checked}
        status={isError ? 'Error' : isDisable ? 'Disable' : undefined}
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
