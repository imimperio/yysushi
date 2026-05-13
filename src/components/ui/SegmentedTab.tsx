import React from 'react';

export interface SegmentedTabProps {
  className?: string;
  select?: boolean;
  label?: string;
}

export default function SegmentedTab({
  className,
  select = true,
  label,
}: SegmentedTabProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-8) var(--spacing-16)',
        position: 'relative',
        borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
        borderBottom: select
          ? 'var(--border-width-thick) solid var(--color-primary-dark)'
          : 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-4)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-family-base)',
            fontWeight: select
              ? 'var(--font-weight-extrabold)'
              : 'var(--font-weight-regular)',
            fontSize: 'var(--font-size-body)',
            lineHeight: 'var(--line-height-default)',
            fontStyle: 'normal',
            color: select
              ? 'var(--color-primary-dark)'
              : 'var(--color-text-primary)',
            whiteSpace: 'nowrap',
          }}
        >
          {label || (select ? 'General Profile' : 'Account Info')}
        </p>
      </div>
    </div>
  );
}
