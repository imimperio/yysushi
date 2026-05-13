import React from 'react';

export type TooltipAlign = 'Left' | 'Center' | 'Right';

export interface TooltipProps {
  className?: string;
  align?: TooltipAlign;
  text?: string;
}

export default function Tooltip({
  className,
  align = 'Center',
  text = '{information}',
}: TooltipProps) {
  const isLeft = align === 'Left';
  const isRight = align === 'Right';
  const isCenter = align === 'Center';

  return (
    <div className={className || 'h-0 relative w-[24px]'}>
      {/* Pointer */}
      <div
        className={`absolute bottom-0 flex items-center justify-center size-[8px] ${
          isLeft
            ? 'left-[8.22px]'
            : isRight
            ? 'right-[7.78px]'
            : '-translate-x-1/2 left-[calc(50%+0.22px)]'
        }`}
      >
        <div className="flex-none rotate-180">
          <div className="relative size-[8px]" data-name="Pointer">
            <div className="absolute bottom-1/4 left-[6.7%] right-[6.7%] top-0">
              {/* Using CSS triangle instead of image */}
              <div
                className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-[var(--color-bg-tooltip)]"
                style={{ borderTopColor: 'var(--color-bg-tooltip)' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* InfoBox */}
      <div
        className={`absolute bg-[var(--color-bg-tooltip)] bottom-[4px] content-stretch flex flex-col items-center justify-center px-[4px] py-[2px] rounded-[var(--radius-md)] ${
          isLeft
            ? 'left-[-1.28px]'
            : isRight
            ? 'right-[-2.72px]'
            : '-translate-x-1/2 left-[calc(50%-0.28px)]'
        }`}
        data-name="InfoBox"
      >
        <div
          className={
            'flex flex-col font-[var(--font-family-base)] justify-end leading-[0] not-italic relative shrink-0 text-[0px] text-[var(--color-bg-white)] whitespace-nowrap ' +
            (isLeft ? 'text-[10px]' : '')
          }
        >
          <p
            className={
              'leading-[1.45] ' +
              (isLeft
                ? ''
                : 'text-[var(--font-size-small)]')
            }
            style={{
              fontWeight: isLeft ? undefined : 'var(--font-weight-bold)',
            }}
          >
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}
