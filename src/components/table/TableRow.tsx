import React from 'react';

export type RowType = 'Action' | 'Text' | 'Number' | 'Date' | 'Status' | 'Empty' | 'Checkbox' | 'Tag' | 'Dropdown' | 'Text area';

export interface TableRowProps {
  className?: string;
  type?: RowType;
}

function Chip({ className, text = 'Text Here' }: { className?: string; text?: string }) {
  return (
    <div
      className={className || 'content-stretch flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[20px]'}
      style={{
        backgroundColor: 'var(--color-primary-dark)',
      }}
      data-node-id="15550:9875"
    >
      <div className="relative shrink-0 size-[12px]" data-name="Icon Left">
        [tag-icon-left]
      </div>
      <div
        className="flex flex-col justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap"
        style={{
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-family-base)',
          fontSize: 'var(--font-size-small)',
        }}
      >
        <p style={{ lineHeight: 'var(--line-height-default)' }}>{text}</p>
      </div>
      <div className="relative shrink-0 size-[12px]" data-name="Icon Right">
        [tag-icon-right]
      </div>
    </div>
  );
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

export default function TableRow({ className, type = 'Text' }: TableRowProps) {
  const isAction = type === 'Action';
  const isCheckbox = type === 'Checkbox';
  const isDate = type === 'Date';
  const isDropdown = type === 'Dropdown';
  const isEmpty = type === 'Empty';
  const isNumber = type === 'Number';
  const isStatus = type === 'Status';
  const isTag = type === 'Tag';
  const isTextArea = type === 'Text area';

  return (
    <div
      className={`content-stretch flex gap-[4px] items-center ${
        isDropdown
          ? 'justify-center p-[4px] relative w-[176px]'
          : ['Tag', 'Text area'].includes(type)
          ? 'justify-center p-[4px] relative w-[168px]'
          : isCheckbox
          ? 'justify-center px-[4px] py-[6px] relative w-[168px]'
          : isAction
          ? 'justify-end p-[4px] relative w-[168px]'
          : isEmpty
          ? 'h-[20px] p-[4px] w-[168px]'
          : 'p-[4px] relative w-[168px]'
      } ${className || ''}`}
      style={{ fontFamily: 'var(--font-family-base)' }}
    >
      {['Text', 'Number', 'Date'].includes(type) && (
        <p
          className={`flex-[1_0_0] min-w-px not-italic relative text-[var(--font-size-body)] ${
            isNumber ? 'text-right' : ''
          }`}
          style={{
            color: 'var(--color-text-primary)',
            fontFamily: 'var(--font-family-base)',
            lineHeight: 'var(--line-height-default)',
            fontWeight: 'var(--font-weight-regular)',
          }}
        >
          {isDate ? '12 มกราคม 2562' : isNumber ? '1,234' : 'Text'}
        </p>
      )}

      {isStatus && (
        <>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Circle filled">
            [circle-filled-icon]
          </div>
          <p
            className="flex-[1_0_0] min-w-px not-italic relative text-[var(--font-size-body)]"
            style={{
              color: 'var(--color-text-primary)',
              fontFamily: 'var(--font-family-base)',
              lineHeight: 'var(--line-height-default)',
              fontWeight: 'var(--font-weight-regular)',
            }}
          >
            True
          </p>
        </>
      )}

      {isAction && (
        <>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="External link">
            [external-link-icon]
          </div>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Edit filled">
            [edit-filled-icon]
          </div>
          <div className="relative shrink-0 size-[16px]" data-name="Delete">
            [delete-icon]
          </div>
        </>
      )}

      {isCheckbox && <CheckboxElement />}

      {isTag && <Chip className="shrink-0" />}

      {isDropdown && (
        <div className="content-stretch flex flex-[1_0_0] flex-col items-center min-w-px relative" data-node-id="15158:17882" data-name="Textfield">
          <div
            className="content-stretch flex gap-[4px] h-[32px] items-start overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0 w-full"
            style={{
              backgroundColor: 'var(--color-bg-white-opaque)',
              border: 'var(--border-width-thin) solid var(--color-bg-disabled)',
            }}
            data-node-id="I15158:17882;8182:3002"
            data-name="Box"
          >
            <div className="h-full relative shrink-0 w-[16px]" data-node-id="I15158:17882;8182:3004" data-name="icon left">
              [dropdown-icon-left]
            </div>
            <div
              className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-w-px not-italic relative text-[var(--font-size-body)]"
              style={{
                color: 'var(--color-text-placeholder)',
                fontFamily: 'var(--font-family-base)',
              }}
              data-node-id="I15158:17882;8182:3007"
            >
              <p style={{ lineHeight: 'var(--line-height-default)' }}>{`{Placeholder}`}</p>
            </div>
            <div className="h-full relative shrink-0 w-[16px]" data-node-id="I15158:17882;8182:3008" data-name="icon right 1">
              [dropdown-icon-right]
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-start min-h-[18px] pt-px relative shrink-0 w-full" data-node-id="I15158:17882;8182:3014" data-name="Description">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I15158:17882;8182:3015" data-name="MinorAction">
              <div className="overflow-clip relative shrink-0 size-[12px]" data-node-id="I15158:17882;8182:3016" data-name="Download">
                [download-icon]
              </div>
              <p
                className="not-italic relative shrink-0 whitespace-nowrap"
                style={{
                  color: 'var(--color-link)',
                  fontSize: 'var(--font-size-small)',
                  fontFamily: 'var(--font-family-base)',
                  lineHeight: 'var(--line-height-default)',
                  fontWeight: 'var(--font-weight-regular)',
                }}
                data-node-id="I15158:17882;8182:3017"
              >
                ดาวน์โหลดไฟล์
              </p>
            </div>
            <p
              className="flex-[1_0_0] min-w-px not-italic relative"
              style={{
                color: 'var(--color-text-primary)',
                fontSize: 'var(--font-size-small)',
                fontFamily: 'var(--font-family-base)',
                lineHeight: 'var(--line-height-default)',
                fontWeight: 'var(--font-weight-regular)',
              }}
              data-node-id="I15158:17882;8182:3018"
            >
              {`{คำขยาย หรือ Error}`}
            </p>
          </div>
        </div>
      )}

      {isTextArea && (
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[98px] items-center min-w-px relative" data-node-id="15158:17939" data-name="Textarea">
          <div
            className="content-stretch flex flex-[1_0_0] gap-[4px] items-start min-h-px overflow-clip px-[8px] py-[6px] relative rounded-[4px] w-full"
            style={{
              backgroundColor: 'var(--color-bg-white-opaque)',
              border: 'var(--border-width-thin) solid var(--color-bg-disabled)',
            }}
            data-node-id="I15158:17939;8182:5226"
            data-name="Box"
          >
            <div className="h-full relative shrink-0 w-[16px]" data-node-id="I15158:17939;8182:5228" data-name="icon left">
              [textarea-icon-left]
            </div>
            <div
              className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-w-px not-italic relative text-[var(--font-size-body)]"
              style={{
                color: 'var(--color-text-placeholder)',
                fontFamily: 'var(--font-family-base)',
              }}
              data-node-id="I15158:17939;8182:5231"
            >
              <p style={{ lineHeight: 'var(--line-height-default)' }}>{`{Placeholder}`}</p>
            </div>
            <div className="absolute bottom-[-1px] right-[-1px] size-[10px]" data-node-id="I15158:17939;15463:7740" data-name="Expand">
              [expand-icon]
            </div>
          </div>
          <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I15158:17939;15463:7421" data-name="Underline Detail">
            <div
              className="content-stretch flex flex-[1_0_0] gap-[4px] items-start justify-end min-h-[18px] min-w-px not-italic pt-px relative"
              style={{
                color: 'var(--color-text-primary)',
                fontSize: 'var(--font-size-small)',
                fontFamily: 'var(--font-family-base)',
                lineHeight: 'var(--line-height-default)',
              }}
              data-node-id="I15158:17939;8182:5238"
              data-name="Description"
            >
              <p className="flex-[1_0_0] min-w-px relative" data-node-id="I15158:17939;8182:5242">{`{คำขยาย หรือ Error}`}</p>
              <p className="relative shrink-0 whitespace-nowrap" data-node-id="I15158:17939;15463:7383">0/200</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
