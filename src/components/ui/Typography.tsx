import React from 'react';

export type TypographyVariant = 'H1' | 'H2' | 'H3' | 'Body' | 'Small' | 'Action' | 'Tiny';

export interface TypographyProps {
  className?: string;
  variant?: TypographyVariant;
  children: React.ReactNode;
}

export default function Typography({ className, variant = 'Body', children }: TypographyProps) {
  const variantStyles = {
    H1: 'font-["Sarabun:Medium",sans-serif] text-[80px] leading-[normal]',
    H2: 'font-["Sarabun:ExtraBold",sans-serif] text-[22px] leading-[normal]',
    H3: 'font-["Sarabun:ExtraBold",sans-serif] text-[22px] leading-[normal]',
    Body: 'font-["Sarabun:Regular",sans-serif] text-[14px] leading-[1.45]',
    Small: 'font-["Sarabun:Regular",sans-serif] text-[10px] leading-[1.45]',
    Action: 'font-["Sarabun:Bold",sans-serif] text-[11px] leading-[1.45]',
    Tiny: 'text-[2.666px]',
  };

  const colorStyle = 'text-[#212121]';

  return (
    <p className={`${variantStyles[variant]} ${colorStyle} not-italic relative ${className || ''}`}>
      {children}
    </p>
  );
}
