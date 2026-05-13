import React from 'react';

export interface LiftingProps {
  className?: string;
  icon?: boolean;
  selected?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

export default function Lifting({
  className,
  icon = true,
  selected = true,
  onClick,
  children,
}: LiftingProps) {
  const backgroundColor = selected ? 'var(--color-primary-dark)' : 'var(--color-bg-disabled)';
  const fontWeight = selected ? 'var(--font-weight-extrabold)' : 'var(--font-weight-regular)';
  const paddingX = icon ? 'var(--spacing-4)' : 'var(--spacing-8)';
  const paddingRight = 'var(--spacing-8)';

  return (
    <div
      className={className || 'content-stretch flex items-center relative cursor-pointer'}
      style={{
        padding: 'var(--spacing-4)',
        paddingLeft: icon ? 'var(--spacing-4)' : 'var(--spacing-8)',
        paddingRight: paddingRight,
        borderRadius: 'var(--radius-round)',
        backgroundColor,
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-4)',
      }}
      onClick={onClick}
    >
      {icon && (
        <div
          style={{
            width: '20px',
            height: '20px',
            flexShrink: 0,
            position: 'relative',
          }}
        >
          [status-icon]
        </div>
      )}
      <p
        style={{
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-family-base)',
          fontSize: 'var(--font-size-body)',
          fontWeight,
          lineHeight: 'var(--line-height-default)',
          whiteSpace: 'nowrap',
        }}
      >
        {children || '{Text}'}
      </p>
    </div>
  );
}
