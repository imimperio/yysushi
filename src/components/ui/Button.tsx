import React from 'react';

export type ButtonColor = 'Link' | 'Primary' | 'Secondary' | 'Black' | 'Red' | 'Green' | 'Yellow' | 'Blue' | 'Purple';
export type ButtonStatus = 'Normal' | 'Hover' | 'Press' | 'Disable';

export interface ButtonProps {
  className?: string;
  color?: ButtonColor;
  iconLeft1?: boolean;
  iconRight1?: boolean;
  status?: ButtonStatus;
  text?: string;
}

// Icons - skipped for now (to be implemented later)
// const iconUrls = { ... };

export default function Button({
  className,
  color = 'Primary',
  iconLeft1 = true,
  iconRight1 = true,
  status = 'Normal',
  text = '{Submit}',
}: ButtonProps) {
  const isBlackAndDisable = color === 'Black' && status === 'Disable';
  const isBlackAndHover = color === 'Black' && status === 'Hover';
  const isBlackAndNormal = color === 'Black' && status === 'Normal';
  const isBlackAndPress = color === 'Black' && status === 'Press';
  const isBlueAndDisable = color === 'Blue' && status === 'Disable';
  const isBlueAndHover = color === 'Blue' && status === 'Hover';
  const isBlueAndNormal = color === 'Blue' && status === 'Normal';
  const isBlueAndPress = color === 'Blue' && status === 'Press';
  const isDisableAndIsPrimaryOrBlack = status === 'Disable' && ['Primary', 'Black'].includes(color);
  const isDisableAndIsRedOrBlueOrPurpleOrGreenOrYellow = status === 'Disable' && ['Red', 'Blue', 'Purple', 'Green', 'Yellow'].includes(color);
  const isDisableAndIsSecondaryOrLink = status === 'Disable' && ['Secondary', 'Link'].includes(color);
  const isGreenAndDisable = color === 'Green' && status === 'Disable';
  const isGreenAndHover = color === 'Green' && status === 'Hover';
  const isGreenAndNormal = color === 'Green' && status === 'Normal';
  const isGreenAndPress = color === 'Green' && status === 'Press';
  const isLinkAndDisable = color === 'Link' && status === 'Disable';
  const isLinkAndIsHoverOrPress = color === 'Link' && ['Hover', 'Press'].includes(status);
  const isLinkAndNormal = color === 'Link' && status === 'Normal';
  const isLinkAndPress = color === 'Link' && status === 'Press';
  const isPrimaryAndHover = color === 'Primary' && status === 'Hover';
  const isPrimaryAndNormal = color === 'Primary' && status === 'Normal';
  const isPrimaryAndPress = color === 'Primary' && status === 'Press';
  const isPurpleAndDisable = color === 'Purple' && status === 'Disable';
  const isPurpleAndHover = color === 'Purple' && status === 'Hover';
  const isPurpleAndNormal = color === 'Purple' && status === 'Normal';
  const isPurpleAndPress = color === 'Purple' && status === 'Press';
  const isRedAndHover = color === 'Red' && status === 'Hover';
  const isRedAndIsNormalOrPress = color === 'Red' && ['Normal', 'Press'].includes(status);
  const isRedAndNormal = color === 'Red' && status === 'Normal';
  const isRedAndPress = color === 'Red' && status === 'Press';
  const isSecondaryAndDisable = color === 'Secondary' && status === 'Disable';
  const isSecondaryAndHover = color === 'Secondary' && status === 'Hover';
  const isSecondaryAndIsNormalOrPress = color === 'Secondary' && ['Normal', 'Press'].includes(status);
  const isSecondaryAndNormal = color === 'Secondary' && status === 'Normal';
  const isSecondaryAndPress = color === 'Secondary' && status === 'Press';
  const isYellowAndDisable = color === 'Yellow' && status === 'Disable';
  const isYellowAndHover = color === 'Yellow' && status === 'Hover';
  const isYellowAndNormal = color === 'Yellow' && status === 'Normal';
  const isYellowAndPress = color === 'Yellow' && status === 'Press';

  return (
    <div
      className={className || `content-stretch flex items-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] ${
        color === 'Link'
          ? ''
          : isYellowAndPress
          ? 'bg-[var(--color-primary-lightest)]'
          : isGreenAndPress
          ? 'bg-[var(--color-success-light)]'
          : isPurpleAndPress
          ? 'bg-[var(--set-tretiary-purplish-blue-60)]'
          : isBlueAndPress
          ? 'bg-[var(--color-link-hover)]'
          : isRedAndPress
          ? 'bg-[var(--set-tretiary-purplish-red-60)]'
          : isGreenAndHover
          ? 'bg-[var(--color-success-dark)]'
          : isPurpleAndHover
          ? 'bg-[var(--set-tretiary-purplish-blue-100)]'
          : isBlueAndHover
          ? 'bg-[var(--color-link)]'
          : isRedAndHover
          ? 'bg-[var(--color-error)]'
          : color === 'Black' && ['Hover', 'Press'].includes(status)
          ? 'bg-[var(--set-tretiary-gray-60)]'
          : isYellowAndHover
          ? 'bg-[var(--color-primary-hover)]'
          : isPrimaryAndPress
          ? 'bg-[var(--color-primary-hover)]'
          : isPrimaryAndHover
          ? 'bg-[var(--color-primary-dark)]'
          : isYellowAndNormal
          ? 'bg-gradient-to-b from-[var(--color-gradient-yellow-start)] to-[var(--color-gradient-yellow-end)] to-[88%]'
          : isGreenAndNormal
          ? 'bg-gradient-to-b from-[var(--color-gradient-green-start)] to-[var(--color-gradient-green-end)] to-[88%]'
          : isPurpleAndNormal
          ? 'bg-gradient-to-b from-[var(--color-gradient-purple-start)] to-[var(--color-gradient-purple-end)] to-[88%]'
          : isBlueAndNormal
          ? 'bg-gradient-to-b from-[var(--color-gradient-blue-start)] to-[var(--color-gradient-blue-end)] to-[88%]'
          : isRedAndNormal
          ? 'bg-gradient-to-b from-[var(--color-gradient-red-start)] to-[var(--color-gradient-red-end)] to-[88%]'
          : isBlackAndNormal
          ? 'bg-gradient-to-b from-[var(--color-gradient-black-start)] to-[var(--color-gradient-black-end)] to-[88%]'
          : isSecondaryAndDisable
          ? 'bg-[var(--color-bg-disabled)] border border-[var(--color-bg-disabled)] border-solid'
          : color === 'Secondary' && ['Hover', 'Press'].includes(status)
          ? 'bg-gradient-to-b border border-[var(--color-border-secondary)] border-solid from-[var(--color-bg-gray-light)] to-[var(--color-bg-gray)]'
          : isSecondaryAndNormal
          ? 'bg-gradient-to-b border border-[var(--color-border-secondary)] border-solid from-[var(--color-gradient-secondary-start)] to-[var(--color-gradient-secondary-end)] to-[88%]'
          : status === 'Disable' && ['Primary', 'Black', 'Red', 'Blue', 'Purple', 'Green', 'Yellow'].includes(color)
          ? 'bg-[var(--color-bg-disabled)]'
          : 'bg-gradient-to-b from-[var(--color-gradient-primary-start)] to-[var(--color-gradient-primary-end)] to-[88%]'
      }`}
    >
      {/* Icons and text content - icons skipped for now */}
      {iconLeft1 && (
        <div className="relative shrink-0 size-[16px]">
          {/* <img alt="" className="absolute block inset-0 max-w-none size-full" src={iconUrl} /> */}
        </div>
      )}
      <div className="content-stretch flex items-center px-[8px] relative shrink-0">
        <div
          className={`flex flex-col justify-center leading-[0] not-italic relative shrink-0 text-center whitespace-nowrap ${
            ['Link'].includes(color) || ['Primary', 'Secondary', 'Black'].includes(color) && status !== 'Disable'
              ? 'text-[var(--color-text-primary)] text-[14px]'
              : ['Green', 'Yellow'].includes(color) && status !== 'Disable'
              ? 'text-[var(--color-text-primary)] text-[14px]'
              : status === 'Disable'
              ? 'text-[var(--color-text-disabled)] text-[14px]'
              : 'text-white text-[14px]'
          } font-[var(--font-family-base)]`}
        >
          <p className="leading-[1.45]">{text}</p>
        </div>
      </div>
      {iconRight1 && (
        <div className="relative shrink-0 size-[16px]">
          {/* <img alt="" className="absolute block inset-0 max-w-none size-full" src={iconUrl} /> */}
        </div>
      )}
    </div>
  );
}
