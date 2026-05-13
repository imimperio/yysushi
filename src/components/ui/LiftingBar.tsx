import React from 'react';
import Lifting from './Lifting';
import LiftAccordion from './LiftAccordion';

export interface LiftingItem {
  id: string;
  text: string;
  icon?: boolean;
  selected?: boolean;
}

export interface LiftingBarProps {
  className?: string;
  items: LiftingItem[];
  expanded?: boolean;
  onToggle?: () => void;
  onItemClick?: (id: string) => void;
}

export default function LiftingBar({
  className,
  items,
  expanded = true,
  onToggle,
  onItemClick,
}: LiftingBarProps) {
  return (
    <div
      className={className || ''}
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        padding: 'var(--spacing-6)',
        paddingBottom: 'var(--spacing-6)',
        paddingTop: 'var(--spacing-6)',
        gap: 'var(--spacing-8)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: expanded ? 'wrap' : 'nowrap',
          gap: 'var(--spacing-8)',
          alignItems: 'flex-start',
          flex: 1,
          maxHeight: expanded ? 'none' : '36px',
          overflow: expanded ? 'visible' : 'hidden',
        }}
      >
        {items.map((item) => (
          <Lifting
            key={item.id}
            icon={item.icon ?? true}
            selected={item.selected ?? false}
            onClick={() => onItemClick?.(item.id)}
          >
            {item.text}
          </Lifting>
        ))}
      </div>
      <LiftAccordion expand={expanded} onClick={onToggle} />
    </div>
  );
}
