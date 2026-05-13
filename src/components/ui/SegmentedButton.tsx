import React from 'react';

export interface SegmentedButtonProps {
  className?: string;
  selected?: boolean;
  state?: 'Left' | 'Middle' | 'Right';
  text?: string;
}

export default function SegmentedButton({
  className,
  selected = true,
  state = 'Left',
  text = '{Menu}',
}: SegmentedButtonProps) {
  const isNotSelected = !selected;

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-6) var(--spacing-16)',
        position: 'relative',
        border: 'var(--border-width-thin) solid var(--color-bg-overlay)',
        background: isNotSelected
          ? `linear-gradient(to bottom, var(--color-bg-white), var(--color-bg-gray-dark))`
          : `linear-gradient(to bottom, var(--color-gradient-primary-start), var(--color-gradient-primary-end))`,
        borderRadius:
          state === 'Left'
            ? 'var(--radius-md) 0 0 var(--radius-md)'
            : state === 'Right'
              ? '0 var(--radius-md) var(--radius-md) 0'
              : '0',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-family-base)',
          fontWeight: 'var(--font-weight-extrabold)',
          fontSize: 'var(--font-size-body)',
          lineHeight: 'var(--line-height-default)',
          color: 'var(--color-text-primary)',
          fontStyle: 'normal',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </p>
    </div>
  );
}
