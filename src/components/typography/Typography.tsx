import React from 'react';

type TypographyProps = {
  variant?: 'H1' | 'H2' | 'H3' | 'Body' | 'BodyStrike' | 'BodyLink' | 'BodyBold' | 'BodySmall' | 'BodySmallBold';
  className?: string;
  children: React.ReactNode;
  color?: string;
  href?: string;
};

const variantStyles: Record<string, React.CSSProperties> = {
  H1: {
    fontSize: 'var(--font-size-h1)',
    fontWeight: 'var(--font-weight-extrabold)',
  },
  H2: {
    fontSize: 'var(--font-size-h2)',
    fontWeight: 'var(--font-weight-extrabold)',
  },
  H3: {
    fontSize: 'var(--font-size-h3)',
    fontWeight: 'var(--font-weight-extrabold)',
  },
  Body: {
    fontSize: 'var(--font-size-body)',
    fontWeight: 'var(--font-weight-regular)',
  },
  BodyStrike: {
    fontSize: 'var(--font-size-body)',
    fontWeight: 'var(--font-weight-regular)',
    textDecoration: 'line-through',
    textDecorationStyle: 'solid',
    textDecorationSkipInk: 'none',
  },
  BodyLink: {
    fontSize: 'var(--font-size-body)',
    fontWeight: 'var(--font-weight-regular)',
    textDecoration: 'underline',
    textDecorationStyle: 'solid',
    textDecorationSkipInk: 'none',
  },
  BodyBold: {
    fontSize: 'var(--font-size-body)',
    fontWeight: 'var(--font-weight-bold)',
  },
  BodySmall: {
    fontSize: 'var(--font-size-small)',
    fontWeight: 'var(--font-weight-regular)',
  },
  BodySmallBold: {
    fontSize: 'var(--font-size-small)',
    fontWeight: 'var(--font-weight-extrabold)',
  },
};

const baseStyle: React.CSSProperties = {
  fontFamily: 'var(--font-family-base)',
  lineHeight: 'var(--line-height-default)',
  fontStyle: 'normal',
  margin: 0,
};

export default function Typography({
  variant = 'Body',
  className,
  children,
  color = 'var(--color-text-primary)',
  href,
}: TypographyProps) {
  const style = {
    ...baseStyle,
    ...variantStyles[variant],
    color: color.startsWith('--') ? `var(${color})` : color,
  };

  if (variant === 'BodyLink' && href) {
    return (
      <a href={href} className={className} style={style}>
        {children}
      </a>
    );
  }

  return (
    <p className={className} style={style}>
      {children}
    </p>
  );
}
