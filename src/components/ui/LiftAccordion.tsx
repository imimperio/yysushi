import React from 'react';

export interface LiftAccordionProps {
  className?: string;
  expand?: boolean;
  onClick?: () => void;
}

export default function LiftAccordion({
  className,
  expand = true,
  onClick,
}: LiftAccordionProps) {
  const arrowRotation = expand ? '-90deg' : '90deg';

  return (
    <button
      className={className || ''}
      style={{
        width: '28px',
        height: '28px',
        borderRadius: '28px',
        background: `linear-gradient(to bottom, var(--color-bg-gray-light), var(--color-bg-gray))`,
        border: '1px solid var(--color-bg-header)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      onClick={onClick}
      type="button"
    >
      <div
        style={{
          width: '28px',
          height: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            transform: `rotate(${arrowRotation})`,
            width: '10px',
            height: '10px',
            position: 'relative',
          }}
        >
          {/* Arrow icon placeholder */}
          [chevron-right]
        </div>
      </div>
    </button>
  );
}
