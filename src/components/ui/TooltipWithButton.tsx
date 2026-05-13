import React from 'react';

import Tooltip, { TooltipProps } from './Tooltip';
import Button from './Button';

export interface TooltipWithButtonProps {
  className?: string;
  toolTip?: boolean;
  tooltipProps?: Partial<TooltipProps>;
  buttonText?: string;
}

export default function TooltipWithButton({
  className,
  toolTip = true,
  tooltipProps,
  buttonText,
}: TooltipWithButtonProps) {
  return (
    <div className={className || 'content-stretch flex flex-col items-center relative'}>
      {toolTip && (
        <Tooltip
          align="Center"
          text="{information}"
          className="h-0 relative shrink-0 w-[24px]"
          {...tooltipProps}
        />
      )}
      <Button text={buttonText || '{Submit}'} />
    </div>
  );
}
