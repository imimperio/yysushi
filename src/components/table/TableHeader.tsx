import React from 'react';

export type HeaderType = 'Text' | 'Number' | 'Date' | 'Status' | 'Action' | 'Action PDF' | 'Checkbox' | 'Type9';

export interface TableHeaderProps {
  className?: string;
  info?: boolean;
  sorting?: boolean;
  type?: HeaderType;
  text?: string;
}

function CheckboxElement({ className }: { className?: string }) {
  return (
    <div
      className={className || 'size-[16px]'}
      style={{
        backgroundColor: 'var(--color-bg-white-opaque)',
        border: 'var(--border-width-thin) solid var(--color-primary-dark)',
        borderRadius: 'var(--radius-md)',
      }}
      data-node-id="8256:7097"
    >
      [checkbox-icon]
    </div>
  );
}

export default function TableHeader({
  className,
  info = false,
  sorting = false,
  type = 'Text',
  text = 'Text',
}: TableHeaderProps) {
  const isAction = type === 'Action';
  const isActionPdf = type === 'Action PDF';
  const isCheckbox = type === 'Checkbox';
  const isCheckboxOrType9 = ['Checkbox', 'Type9'].includes(type);
  const isDate = type === 'Date';
  const isNumber = type === 'Number';
  const isStatus = type === 'Status';
  const isText = type === 'Text';
  const isType9 = type === 'Type9';

  return (
    <div
      className={`content-stretch flex gap-[4px] items-center overflow-clip px-[4px] py-[8px] relative w-[168px] ${
        isType9
          ? 'flex-col justify-center'
          : isCheckbox
          ? 'h-[28px] justify-center'
          : isActionPdf
          ? 'h-[28px]'
          : 'h-[34px]'
      } ${className || ''}`}
      style={{
        backgroundColor: 'var(--color-bg-header)',
        fontFamily: 'var(--font-family-base)',
      }}
    >
      {['Text', 'Number', 'Date', 'Status', 'Action', 'Action PDF', 'Type9', 'Text'].includes(type) && (
        <div
          className={`flex flex-col justify-center leading-[0] not-italic relative ${
            isType9
              ? 'h-[18px] min-w-full shrink-0 text-[var(--font-size-action)] text-center w-[min-content]'
              : isActionPdf
              ? 'flex-[1_0_0] min-w-px text-[var(--font-size-action)] text-right'
              : ['Number', 'Action'].includes(type)
              ? 'flex-[1_0_0] min-w-px text-[var(--font-size-body)] text-right'
              : 'flex-[1_0_0] min-w-px text-[var(--font-size-body)]'
          }`}
          style={{
            color: 'var(--color-text-primary)',
            fontWeight: isType9
              ? 'var(--font-weight-bold)'
              : isActionPdf
              ? 'var(--font-weight-bold)'
              : 'var(--font-weight-extrabold)',
          }}
        >
          <p style={{ lineHeight: 'var(--line-height-default)' }}>
            {text}
          </p>
        </div>
      )}

      {['Text', 'Number', 'Date', 'Status', 'Action', 'Action PDF', 'Text'].includes(type) && info && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Information">
          [information-icon]
        </div>
      )}

      {['Text', 'Number', 'Date', 'Status', 'Action', 'Action PDF', 'Text'].includes(type) && sorting && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Sorting">
          [sorting-icon]
        </div>
      )}

      {isCheckboxOrType9 && <CheckboxElement />}

      {isCheckboxOrType9 && info && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Information">
          [information-icon]
        </div>
      )}

      {isCheckboxOrType9 && sorting && (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Sorting">
          [sorting-icon]
        </div>
      )}
    </div>
  );
}
