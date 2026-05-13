import React from 'react';

export type RadioStatus = 'Error' | 'Enable' | 'Disable';

export interface RadiobuttonElementProps {
  className?: string;
  checked?: boolean;
  status?: RadioStatus;
}

export default function RadiobuttonElement({
  className,
  checked = true,
  status = 'Enable',
}: RadiobuttonElementProps) {
  const isCheckedAndDisable = checked && status === 'Disable';
  const isCheckedAndError = checked && status === 'Error';
  const isNotCheckedAndDisable = !checked && status === 'Disable';
  const isNotCheckedAndEnable = !checked && status === 'Enable';
  const isNotCheckedAndError = !checked && status === 'Error';

  return (
    <div className={className || 'relative size-[16px]'}>
      {/* Radio button outer circle */}
      <div
        className={`absolute inset-[1px] rounded-full border-2 border-solid ${
          isNotCheckedAndError
            ? 'bg-[var(--color-bg-white-opaque)] border-[var(--color-error)]'
            : isNotCheckedAndDisable
            ? 'bg-[var(--color-bg-gray-medium)] border-[var(--color-bg-disabled)]'
            : isNotCheckedAndEnable
            ? 'bg-[var(--color-bg-white-opaque)] border-[var(--color-primary-dark)]'
            : isCheckedAndError
            ? 'bg-[var(--color-bg-pink-light)] border-[var(--color-error)]'
            : isCheckedAndDisable
            ? 'bg-[var(--color-bg-disabled)] border-[var(--color-bg-disabled)]'
            : 'bg-[var(--color-primary-dark)] border-[var(--color-primary-dark)]'
        }`}
      />
      {/* Internal circle when checked */}
      {checked && (
        <div
          className={`absolute rounded-full ${
            isCheckedAndError
              ? 'bg-[var(--color-error)]'
              : isCheckedAndDisable
              ? 'bg-[var(--color-text-disabled)]'
              : 'bg-[var(--color-text-primary)]'
          }`}
          style={{
            width: '6px',
            height: '6px',
            top: '5px',
            left: '5px',
          }}
          data-name="Internal circle"
        >
          {/* Icon placeholder: Internal circle */}
          <span className="block text-[6px] leading-none">[internal-circle]</span>
        </div>
      )}
    </div>
  );
}
