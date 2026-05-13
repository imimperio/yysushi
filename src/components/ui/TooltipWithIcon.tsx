import React from 'react';

import Tooltip, { TooltipProps } from './Tooltip';

export interface TooltipWithIconProps {
  className?: string;
  toolTip?: boolean;
  tooltipProps?: Partial<TooltipProps>;
}

export default function TooltipWithIcon({
  className,
  toolTip = true,
  tooltipProps,
}: TooltipWithIconProps) {
  return (
    <div className={className || 'content-stretch flex flex-col h-[24px] items-end relative'}>
      {toolTip && (
        <Tooltip
          align="Left"
          text="{information}"
          className="h-0 relative shrink-0 w-full"
          {...tooltipProps}
        />
      )}
      {/* Icon placeholder */}
      <div className="overflow-clip relative shrink-0 size-[24px]">
        <div className="flex items-center justify-center h-full text-[var(--color-text-placeholder)]">
          [InformationIcon]
        </div>
      </div>
    </div>
  );
}
