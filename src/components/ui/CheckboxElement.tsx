import React from 'react';

export type CheckboxStatus = 'Enable' | 'Disable' | 'Error';
export type CheckboxValue = 'Checked' | 'Undesired' | 'Unchecked';

export interface CheckboxElementProps {
  className?: string;
  status?: CheckboxStatus;
  value?: CheckboxValue;
}

export default function CheckboxElement({
  className,
  status = 'Enable',
  value = 'Checked',
}: CheckboxElementProps) {
  const isCheckedAndDisable = value === 'Checked' && status === 'Disable';
  const isCheckedAndError = value === 'Checked' && status === 'Error';
  const isUncheckedAndDisable = value === 'Unchecked' && status === 'Disable';
  const isUncheckedAndError = value === 'Unchecked' && status === 'Error';
  const isUncheckedAndEnable = value === 'Unchecked' && status === 'Enable';
  const isUndesiredAndDisable = value === 'Undesired' && status === 'Disable';
  const isUndesiredAndError = value === 'Undesired' && status === 'Error';

  return (
    <div
      className={className || `rounded-[4px] size-[16px] ${
        isUncheckedAndDisable
          ? 'bg-[var(--color-bg-gray-medium)] border border-[var(--color-bg-disabled)] border-solid'
          : isUncheckedAndError
          ? 'bg-[var(--color-bg-white-opaque)] border border-[var(--color-error)] border-solid'
          : isUncheckedAndEnable
          ? 'bg-[var(--color-bg-white-opaque)] border border-[var(--color-primary-dark)] border-solid'
          : status === 'Disable' && ['Undesired', 'Checked'].includes(value)
          ? 'bg-[var(--color-bg-disabled)] relative'
          : status === 'Error' && ['Checked', 'Undesired'].includes(value)
          ? 'bg-[var(--color-bg-pink-light)] border border-[var(--color-error)] border-solid relative'
          : 'bg-[var(--color-primary-dark)] relative'
      }`}
    >
      {value === 'Checked' && (
        <div
          className={`absolute ${
            isCheckedAndError
              ? 'inset-[calc(31.25%-0.38px)_calc(25%-0.5px)_calc(34.38%-0.31px)_calc(25%-0.5px)]'
              : 'bottom-[34.38%] left-1/4 right-1/4 top-[31.25%]'
          }`}
          data-name="Vector"
        >
          <div className="absolute inset-[-18.18%_-12.5%]">
            {/* Icon placeholder: Checkmark */}
            <span className="block text-[12px] leading-none text-[var(--color-text-primary)]">
              [checkmark-icon]
            </span>
          </div>
        </div>
      )}
      {value === 'Undesired' && (
        <div
          className={`absolute ${
            isUndesiredAndError
              ? 'inset-[calc(56.25%+0.13px)_calc(18.75%-0.63px)_calc(43.75%-0.13px)_calc(18.75%-0.63px)]'
              : 'inset-[56.25%_18.75%_43.75%_18.75%]'
          }`}
          data-name="Line"
        >
          <div className="absolute inset-[-2px_0_0_0]">
            {/* Icon placeholder: Minus/Dash */}
            <span className="block text-[10px] leading-none text-[var(--color-text-primary)]">
              [dash-icon]
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
