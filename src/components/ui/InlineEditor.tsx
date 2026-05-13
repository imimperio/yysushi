import React from 'react';

export interface InlineEditorProps {
  className?: string;
}

// Main Inline Editor Component
export default function InlineEditor({ className }: InlineEditorProps) {
  return (
    <div
      className={className || ''}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-40)',
        padding: 'var(--spacing-8) var(--spacing-16)',
        border: 'var(--border-width-thin) solid rgba(0, 0, 0, 0.1)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
      }}
      data-name="Inline Editor"
    >
      {/* Text Formatting Section */}
      <div
        style={{
          display: 'flex',
          gap: 'var(--spacing-20)',
          alignItems: 'flex-start',
          flexShrink: 0,
        }}
        data-name="Text"
      >
        <BoldIcon />
        <ItalicIcon />
        <UnderlineIcon />
        <StrikeThroughIcon />
        <BackgroundColorIcon />
        <TextColorIcon />
        <FontSizeIcon />
      </div>

      {/* Block/Paragraph Section */}
      <div
        style={{
          display: 'flex',
          gap: 'var(--spacing-20)',
          alignItems: 'flex-start',
          flexShrink: 0,
        }}
        data-name="Block"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
          }}
          data-name="Icons / Misc Parts / Icons / Dropdown"
        >
          <AlignLeftIcon />
          <DropdownArrow />
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
          }}
          data-name="Icons / Misc Parts / Icons / Dropdown"
        >
          <OrderedListIcon />
          <DropdownArrow />
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
            width: '35px',
          }}
          data-name="Icons / Misc Parts / Icons / Dropdown"
        >
          <UnorderedListIcon />
          <DropdownArrow />
        </div>
        <IndentIcon />
        <OutdentIcon disabled />
      </div>

      {/* Media Section */}
      <div
        style={{
          display: 'flex',
          gap: 'var(--spacing-20)',
          alignItems: 'flex-start',
          flexShrink: 0,
        }}
        data-name="Media"
      >
        <AlignmentFrame />
        <InsertImageIcon />
        <InsertLinkIcon />
        <InsertFileIcon />
      </div>

      {/* More Section - Right aligned */}
      <div
        style={{
          display: 'flex',
          flex: '1 0 0',
          gap: 'var(--spacing-24)',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          minWidth: '1px',
          borderTopLeftRadius: 'var(--radius-md)',
          borderTopRightRadius: 'var(--radius-md)',
        }}
        data-name="More"
      >
        <UndoIcon disabled />
        <RedoIcon disabled />
        <div
          style={{
            display: 'flex',
            gap: 'var(--spacing-6)',
            alignItems: 'center',
            flexShrink: 0,
          }}
          data-name="Delete"
        >
          <DeleteIcon />
        </div>
      </div>
    </div>
  );
}

// ============================================
// TEXT FORMATTING ICONS
// ============================================

export interface BoldIconProps {
  className?: string;
  active?: boolean;
}

export function BoldIcon({ className, active = false }: BoldIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: active ? 'var(--color-bg-selected)' : 'transparent',
        borderRadius: 'var(--radius-sm)',
      }}
      data-name="Icons / Formatting / bold"
      title="Bold"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M8 11V4H14C16.2091 4 18 5.79086 18 8C18 10.2091 16.2091 12 14 12H8Z"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 12V20H15C17.2091 20 19 18.2091 19 16C19 13.7909 17.2091 12 15 12H8Z"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export interface ItalicIconProps {
  className?: string;
  active?: boolean;
}

export function ItalicIcon({ className, active = false }: ItalicIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: active ? 'var(--color-bg-selected)' : 'transparent',
        borderRadius: 'var(--radius-sm)',
      }}
      data-name="Icons / Formatting / italic"
      title="Italic"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M19 4H10M14 4L10 20M4 20H13"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export interface UnderlineIconProps {
  className?: string;
  active?: boolean;
}

export function UnderlineIcon({ className, active = false }: UnderlineIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: active ? 'var(--color-bg-selected)' : 'transparent',
        borderRadius: 'var(--radius-sm)',
      }}
      data-name="Icons / Formatting / underline"
      title="Underline"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M6 3V8C6 11.3137 8.68629 14 12 14C15.3137 14 18 11.3137 18 8V3"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 20H20"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface StrikeThroughIconProps {
  className?: string;
  active?: boolean;
}

export function StrikeThroughIcon({ className, active = false }: StrikeThroughIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: active ? 'var(--color-bg-selected)' : 'transparent',
        borderRadius: 'var(--radius-sm)',
      }}
      data-name="Icons / Formatting / strikeThrough"
      title="Strikethrough"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4 12H20"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8 5V7C8 8.10457 8.89543 9 10 9H14C15.1046 9 16 8.10457 16 7V5"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 19V17C8 15.8954 8.89543 15 10 15H14C15.1046 15 16 15.8954 16 17V19"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export interface BackgroundColorIconProps {
  className?: string;
  active?: boolean;
}

export function BackgroundColorIcon({ className, active = false }: BackgroundColorIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: active ? 'var(--color-bg-selected)' : 'transparent',
        borderRadius: 'var(--radius-sm)',
      }}
      data-name="Icons / Formatting / backgroundColor"
      title="Background Color"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21Z"
          fill={active ? 'var(--color-primary)' : 'var(--color-bg-white-opaque)'}
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
        />
        <path
          d="M3 9H21"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export interface TextColorIconProps {
  className?: string;
  active?: boolean;
}

export function TextColorIcon({ className, active = false }: TextColorIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: active ? 'var(--color-bg-selected)' : 'transparent',
        borderRadius: 'var(--radius-sm)',
      }}
      data-name="Icons / Formatting / textColor"
      title="Text Color"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 19L7 5H17L12 19Z"
          fill={active ? 'var(--color-primary)' : 'var(--color-bg-white-opaque)'}
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 21H19"
          stroke={active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface FontSizeIconProps {
  className?: string;
}

export function FontSizeIcon({ className }: FontSizeIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        borderRadius: 'var(--radius-sm)',
      }}
      data-name="Icons / Formatting / fontSize"
      title="Font Size"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="6"
          y="18"
          fontFamily="var(--font-family-base)"
          fontSize="14"
          fontWeight="var(--font-weight-bold)"
          fill="var(--color-text-primary)"
        >
          Aa
        </text>
      </svg>
    </div>
  );
}

// ============================================
// PARAGRAPH/BLOCK ICONS
// ============================================

export interface AlignLeftIconProps {
  className?: string;
}

export function AlignLeftIcon({ className }: AlignLeftIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      data-name="Icons / Paragraph / alignLeft"
      title="Align Left"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line
          x1="3"
          y1="6"
          x2="21"
          y2="6"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="3"
          y1="12"
          x2="18"
          y2="12"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="3"
          y1="18"
          x2="15"
          y2="18"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface OrderedListIconProps {
  className?: string;
}

export function OrderedListIcon({ className }: OrderedListIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      data-name="Icons / Paragraph / orderedList"
      title="Numbered List"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="4"
          y="9"
          fontFamily="var(--font-family-base)"
          fontSize="10"
          fontWeight="var(--font-weight-bold)"
          fill="var(--color-text-primary)"
        >
          1
        </text>
        <text
          x="4"
          y="17"
          fontFamily="var(--font-family-base)"
          fontSize="10"
          fontWeight="var(--font-weight-bold)"
          fill="var(--color-text-primary)"
        >
          2
        </text>
        <line
          x1="10"
          y1="7"
          x2="21"
          y2="7"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="15"
          x2="21"
          y2="15"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface UnorderedListIconProps {
  className?: string;
}

export function UnorderedListIcon({ className }: UnorderedListIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      data-name="Icons / Paragraph / unorderedList"
      title="Bullet List"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="5" cy="7" r="2" fill="var(--color-text-primary)" />
        <circle cx="5" cy="15" r="2" fill="var(--color-text-primary)" />
        <line
          x1="10"
          y1="7"
          x2="21"
          y2="7"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="15"
          x2="21"
          y2="15"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface IndentIconProps {
  className?: string;
}

export function IndentIcon({ className }: IndentIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      data-name="Icons / Paragraph / indent"
      title="Increase Indent"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M11 6L7 10L11 14"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="7"
          y1="10"
          x2="21"
          y2="10"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="6"
          x2="21"
          y2="6"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="15"
          y1="14"
          x2="21"
          y2="14"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface OutdentIconProps {
  className?: string;
  disabled?: boolean;
}

export function OutdentIcon({ className, disabled = false }: OutdentIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? '0.25' : '1',
      }}
      data-name="Icons / Paragraph / outdent"
      title="Decrease Indent"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M13 6L17 10L13 14"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="17"
          y1="10"
          x2="3"
          y2="10"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="9"
          y1="6"
          x2="3"
          y2="6"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="9"
          y1="14"
          x2="3"
          y2="14"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

// ============================================
// MEDIA ICONS
// ============================================

export interface InsertImageIconProps {
  className?: string;
}

export function InsertImageIcon({ className }: InsertImageIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      data-name="Icons / Content / insertImage"
      title="Insert Image"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="2"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
        />
        <circle cx="8.5" cy="8.5" r="1.5" fill="var(--color-text-primary)" />
        <path
          d="M21 15L16 10L5 21"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export interface InsertLinkIconProps {
  className?: string;
}

export function InsertLinkIcon({ className }: InsertLinkIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      data-name="Icons / Content / insertLink"
      title="Insert Link"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M10 13C10 13 11.5 11.5 11.5 10C11.5 8.5 10 7 8.5 7H5C3.5 7 2 8.5 2 10C2 11.5 3.5 13 5 13"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14 11C14 11 12.5 12.5 12.5 14C12.5 15.5 14 17 15.5 17H19C20.5 17 22 15.5 22 14C22 12.5 20.5 11 19 11"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="8"
          y1="12"
          x2="16"
          y2="12"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface InsertFileIconProps {
  className?: string;
}

export function InsertFileIcon({ className }: InsertFileIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      data-name="Icons / Content / insertFile"
      title="Insert File"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 2V8H20"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="12"
          y1="13"
          x2="12"
          y2="17"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="15"
          x2="14"
          y2="15"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface AlignmentFrameProps {
  className?: string;
}

export function AlignmentFrame({ className }: AlignmentFrameProps) {
  return (
    <div
      className={className || ''}
      style={{
        display: 'flex',
        gap: 'var(--spacing-4)',
        height: '24px',
        alignItems: 'flex-start',
        position: 'relative',
        flexShrink: 0,
      }}
      data-name="Alignment Frame"
    >
      <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="2" width="6" height="8" rx="1" stroke="var(--color-text-primary)" strokeWidth="2" />
        <rect x="1" y="14" width="6" height="8" rx="1" stroke="var(--color-text-primary)" strokeWidth="2" />
        <rect x="13" y="2" width="6" height="8" rx="1" stroke="var(--color-text-primary)" strokeWidth="2" />
        <rect x="13" y="14" width="6" height="8" rx="1" stroke="var(--color-text-primary)" strokeWidth="2" />
      </svg>
    </div>
  );
}

// ============================================
// ACTION ICONS
// ============================================

export interface UndoIconProps {
  className?: string;
  disabled?: boolean;
}

export function UndoIcon({ className, disabled = false }: UndoIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? '0.25' : '1',
      }}
      data-name="Icons / Arrows / undo"
      title="Undo"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M9 14L4 9L9 4"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 20V13C20 11.9391 19.5786 10.9217 18.8284 10.1716C18.0783 9.42143 17.0609 9 16 9H4"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export interface RedoIconProps {
  className?: string;
  disabled?: boolean;
}

export function RedoIcon({ className, disabled = false }: RedoIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '24px',
        height: '24px',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? '0.25' : '1',
      }}
      data-name="Icons / Arrows / redo"
      title="Redo"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M15 14L20 9L15 4"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 20V13C4 11.9391 4.42143 10.9217 5.17157 10.1716C5.92172 9.42143 6.93913 9 8 9H20"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export interface DeleteIconProps {
  className?: string;
}

export function DeleteIcon({ className }: DeleteIconProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '20px',
        height: '20px',
        position: 'relative',
        flexShrink: 0,
        cursor: 'pointer',
      }}
      data-name="Delete"
      title="Delete"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M3 6H17"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M6 6V16C6 17.1046 6.89543 18 8 18H12C13.1046 18 14 17.1046 14 16V6"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 3V6H12V3"
          stroke="var(--color-text-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export interface DropdownArrowProps {
  className?: string;
}

export function DropdownArrow({ className }: DropdownArrowProps) {
  return (
    <div
      className={className || ''}
      style={{
        width: '8px',
        height: '5px',
        position: 'relative',
        flexShrink: 0,
      }}
      data-name="Icons / Misc Parts / Arrow ↓"
    >
      <svg width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M1 1L4 4L7 1"
          stroke="var(--color-text-placeholder)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
