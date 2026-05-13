import React from 'react';

export interface SegmentProps {
  className?: string;
  segments?: SegmentItem[];
  activeIndex?: number;
  onChange?: (index: number) => void;
}

export interface SegmentItem {
  label: string;
}

export default function Segment({ className, segments = [], activeIndex = 0, onChange }: SegmentProps) {
  return (
    <div className={className || 'bg-[rgba(0,0,0,0.06)] content-stretch flex items-center p-[4px] relative rounded-[4px]'}>
      {segments.map((item, index) => (
        <button
          key={index}
          onClick={() => onChange?.(index)}
          className={`content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[4px] ${
            index === activeIndex
              ? 'bg-[rgba(255,255,255,0.96)]'
              : ''
          }`}
        >
          <div
            className={`font-['Sarabun:Regular',sans-serif] leading-[1.45] not-italic relative text-[14px] text-center whitespace-nowrap ${
              index === activeIndex ? 'text-[#212121]' : 'text-[#9da6ad]'
            }`}
          >
            {item.label}
          </div>
        </button>
      ))}
    </div>
  );
}
