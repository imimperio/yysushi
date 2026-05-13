import React from 'react';

export interface FileChipProps {
  className?: string;
  name: string;
  iconUrl?: string;
  showRemove?: boolean;
  onRemove?: () => void;
}

// Placeholder close icon (X) - to be replaced with actual icon
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function FileChip({
  className,
  name,
  iconUrl,
  showRemove = true,
  onRemove,
}: FileChipProps) {
  return (
    <div
      className={className || ''}
      style={{
        backgroundColor: 'var(--color-bg-cyan-light)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-9)',
        padding: `var(--spacing-4) var(--spacing-8)`,
        borderRadius: 'var(--radius-md)',
        flexShrink: 0,
      }}
      data-name="FileChip"
    >
      {/* File icon - placeholder */}
      <div
        style={{
          width: '16px',
          height: '16px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        data-name="icon"
      >
        {iconUrl ? (
          <img
            alt={name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
            src={iconUrl}
          />
        ) : (
          // Placeholder file icon
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 3H11L13 5V13H3V3Z"
              stroke="var(--color-link)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M5 8H11M5 10H9"
              stroke="var(--color-link)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {/* File name */}
      <p
        style={{
          fontFamily: 'var(--font-family-base)',
          fontSize: 'var(--font-size-body)',
          lineHeight: 'var(--line-height-default)',
          fontStyle: 'normal',
          color: 'var(--color-link)',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          margin: 0,
        }}
      >
        {name}
      </p>

      {/* Remove button */}
      {showRemove && (
        <div
          style={{
            width: '16px',
            height: '16px',
            flexShrink: 0,
            cursor: onRemove ? 'pointer' : 'default',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-link)',
          }}
          data-name="Close-or-Reject"
          onClick={onRemove}
          role={onRemove ? 'button' : undefined}
          tabIndex={onRemove ? 0 : undefined}
          onKeyDown={(e) => {
            if (onRemove && (e.key === 'Enter' || e.key === ' ')) {
              onRemove();
            }
          }}
        >
          <CloseIcon />
        </div>
      )}
    </div>
  );
}
