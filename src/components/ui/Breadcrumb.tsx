import React from 'react';

// Types for sub-components
export interface BreadcrumbPushPinProps {
  className?: string;
  select?: boolean;
}

export interface BreadcrumbTagProps {
  className?: string;
  select?: boolean;
  text?: string;
}

export interface BreadcrumbNavLinkProps {
  className?: string;
  text?: string;
  href?: string;
}

export interface BreadcrumbSeparatorProps {
  className?: string;
  separator?: string;
}

export interface NavItem {
  text: string;
  isCurrent?: boolean;
  href?: string;
}

export interface TagItem {
  text: string;
  select?: boolean;
}

export interface BreadcrumbFullProps {
  className?: string;
  items?: NavItem[];
  showPin?: boolean;
  tags?: TagItem[];
}

// Breadcrumb props for main component
export interface BreadcrumbProps {
  className?: string;
  items?: BreadcrumbItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

// Sub-components

export function BreadcrumbPushPin({ className, select = false }: BreadcrumbPushPinProps) {
  const isSelect = select;

  return (
    <div className={className || 'relative size-[16px]'} data-name="Push pin">
      <div className="absolute inset-0 overflow-clip" data-name="Vector">
        {isSelect ? '[pin-icon-selected]' : '[pin-icon-default]'}
      </div>
    </div>
  );
}

export function BreadcrumbTag({ className, select = false, text = '{65-128: BBL}' }: BreadcrumbTagProps) {
  const isNotSelect = !select;
  const isSelect = select;

  return (
    <div
      className={`content-stretch flex relative h-[26.408px] items-center px-[6px] py-[2px] rounded-[4px] ${
        className || ''
      }`}
      style={{
        backgroundColor: isSelect ? 'var(--color-bg-tag-selected)' : 'var(--color-bg-tag-unselected)',
        gap: 'var(--spacing-6)',
      }}
      data-name="Tag"
    >
      {isNotSelect && (
        <>
          <p
            className="leading-[1.45] not-italic relative shrink-0 whitespace-nowrap"
            style={{ fontWeight: 'var(--font-weight-bold)' }}
            style={{
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-body)',
              fontFamily: 'var(--font-family-base)',
            }}
          >
            {text}
          </p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close-or-Reject">
            [close-tag-icon]
          </div>
        </>
      )}
      {isSelect && (
        <div
          className="content-stretch flex h-[26.408px] items-center px-[6px] py-[2px] relative rounded-[4px] shrink-0"
          style={{
            backgroundColor: 'var(--color-bg-tag-selected)',
            gap: 'var(--spacing-6)',
          }}
          data-name="Tag"
        >
          <p
            className="leading-[1.45] not-italic relative shrink-0 whitespace-nowrap"
            style={{ fontWeight: 'var(--font-weight-bold)' }}
            style={{
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-body)',
              fontFamily: 'var(--font-family-base)',
            }}
          >
            {text}
          </p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close-or-Reject">
            [close-tag-icon]
          </div>
        </div>
      )}
    </div>
  );
}

export function BreadcrumbNavLink({ className, text = 'Nav1', href = '#' }: BreadcrumbNavLinkProps) {
  return (
    <a
      href={href}
      className={`leading-[1.45] not-italic relative shrink-0 hover:underline ${
        className || ''
      }`}
      style={{
        color: 'var(--color-link)',
        fontSize: 'var(--font-size-body)',
        fontFamily: 'var(--font-family-base)',
        fontWeight: 'var(--font-weight-bold)',
      }}
    >
      {text}
    </a>
  );
}

export function BreadcrumbNavCurrent({ className, text = 'NavCurrent' }: BreadcrumbNavLinkProps) {
  return (
    <span
      className={`leading-[1.45] not-italic relative shrink-0 ${
        className || ''
      }`}
      style={{
        color: 'var(--color-text-primary)',
        fontSize: 'var(--font-size-body)',
        fontFamily: 'var(--font-family-base)',
        fontWeight: 'var(--font-weight-bold)',
      }}
    >
      {text}
    </span>
  );
}

export function BreadcrumbSeparator({ className, separator = '/' }: BreadcrumbSeparatorProps) {
  return (
    <span
      className={`leading-[1.45] not-italic relative shrink-0 ${
        className || ''
      }`}
      style={{
        color: 'var(--color-text-primary)',
        fontSize: 'var(--font-size-body)',
        fontFamily: 'var(--font-family-base)',
        fontWeight: 'var(--font-weight-bold)',
      }}
    >
      {separator}
    </span>
  );
}

function PushPin({ className }: { className?: string }) {
  return (
    <div className={className || 'relative size-[16px]'} data-name="Push pin">
      <div className="absolute inset-0 overflow-clip" data-name="Vector">
        [pin-icon]
      </div>
    </div>
  );
}

function Tag({ text, select = false }: { text: string; select?: boolean }) {
  const isNotSelect = !select;

  return (
    <div
      className={`content-stretch flex relative h-[26.408px] items-center px-[6px] py-[2px] rounded-[4px] ${
        className || ''
      }`}
      style={{
        backgroundColor: select ? 'var(--color-bg-tag-selected)' : 'var(--color-bg-tag-unselected)',
        gap: 'var(--spacing-6)',
      }}
      data-name="Tag"
    >
      {isNotSelect && (
        <>
          <p
            className="leading-[1.45] not-italic relative shrink-0 whitespace-nowrap"
            style={{ fontWeight: 'var(--font-weight-bold)' }}
            style={{
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-body)',
              fontFamily: 'var(--font-family-base)',
            }}
          >
            {text}
          </p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close-or-Reject">
            [close-tag-icon]
          </div>
        </>
      )}
      {select && (
        <div
          className="content-stretch flex h-[26.408px] items-center px-[6px] py-[2px] relative rounded-[4px] shrink-0"
          style={{
            backgroundColor: 'var(--color-bg-tag-selected)',
            gap: 'var(--spacing-6)',
          }}
          data-name="Tag"
        >
          <p
            className="leading-[1.45] not-italic relative shrink-0 whitespace-nowrap"
            style={{ fontWeight: 'var(--font-weight-bold)' }}
            style={{
              color: 'var(--color-text-primary)',
              fontSize: 'var(--font-size-body)',
              fontFamily: 'var(--font-family-base)',
            }}
          >
            {text}
          </p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Close-or-Reject">
            [close-tag-icon]
          </div>
        </div>
      )}
    </div>
  );
}

export function BreadcrumbFull({ className, items = [], showPin = true, tags = [] }: BreadcrumbFullProps) {
  const defaultItems: NavItem[] = [
    { text: 'Nav1' },
    { text: 'Nav2' },
    { text: 'Nav3' },
    { text: 'NavCurrent', isCurrent: true }
  ];

  const navItems = items.length > 0 ? items : defaultItems;

  return (
    <div
      className={className || 'content-stretch flex gap-[var(--spacing-16)] h-[30px] items-center py-[2px] relative'}
      style={{ fontFamily: 'var(--font-family-base)' }}
      data-name="Breadcrumb"
    >
      <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Left">
        {navItems.map((item, index) => (
          <React.Fragment key={index}>
            {item.isCurrent ? (
              <BreadcrumbNavCurrent className="relative shrink-0" text={item.text} />
            ) : (
              <BreadcrumbNavLink className="relative shrink-0" text={item.text} href={item.href} />
            )}
            {index < navItems.length - 1 && (
              <BreadcrumbSeparator className="relative shrink-0" />
            )}
          </React.Fragment>
        ))}
        {showPin && <PushPin className="relative shrink-0 size-[16px]" />}
      </div>
      {tags.length > 0 && (
        <div className="content-stretch flex gap-[var(--spacing-16)] items-start relative shrink-0" data-name="Right">
          {tags.map((tag, index) => (
            <Tag key={index} text={tag.text} select={tag.select} />
          ))}
        </div>
      )}
    </div>
  );
}

// Main Breadcrumb component (simple version)
export default function Breadcrumb({ className, items = [] }: BreadcrumbProps) {
  return (
    <div className={className || 'content-stretch flex items-center gap-[4px] relative'}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <span
              className="leading-[1.45] not-italic relative"
              style={{
                color: 'var(--color-text-placeholder)',
                fontSize: 'var(--font-size-body)',
                fontFamily: 'var(--font-family-base)',
                fontWeight: 'var(--font-weight-regular)',
              }}
            >
              /
            </span>
          )}
          <a
            href={item.href}
            className={`leading-[1.45] not-italic relative hover:underline ${
              className || ''
            }`}
            style={{
              color: index === items.length - 1
                ? 'var(--color-text-primary)'
                : 'var(--color-link)',
                fontSize: 'var(--font-size-body)',
                fontFamily: 'var(--font-family-base)',
                fontWeight: 'var(--font-weight-regular)',
            }}
          >
            {item.label}
          </a>
        </React.Fragment>
      ))}
    </div>
  );
}
