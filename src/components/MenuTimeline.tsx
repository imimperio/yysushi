type StatusProps = {
  className?: string;
  status?: 'WIP' | 'Disable';
};

function Status({ className, status = 'Disable' }: StatusProps) {
  return (
    <div className={className || `relative size-[20px] ${status === 'Disable' ? 'overflow-clip' : ''}`}>
      <span className="inline-block size-full text-center">
        {status === 'WIP' ? '[wip-status]' : '[disabled-status]'}
      </span>
    </div>
  );
}

type MenuTimelineProps = {
  className?: string;
  enable?: boolean;
  lineBottom?: boolean;
  lineTop?: boolean;
  selected?: boolean;
  text?: string;
  type?: 'Sub header' | 'Header';
};

export default function MenuTimeline({
  className,
  enable = true,
  lineBottom = true,
  lineTop = true,
  selected = false,
  text = '{Company}',
  type = 'Header',
}: MenuTimelineProps) {
  const isHeader = type === 'Header';
  const isDisabled = !enable;
  const isSelected = selected && enable;
  const isDisabledSelected = selected && !enable;

  return (
    <div
      className={className || `flex items-center gap-[var(--spacing-8)] pr-[var(--spacing-4)] py-[var(--spacing-4)] relative rounded-[var(--radius-md)] w-[194px] ${isSelected ? 'bg-[var(--color-bg-selected)]' : isDisabledSelected ? 'bg-[var(--color-bg-overlay-light)]' : ''}`}
    >
      <div className="absolute left-[6px] top-[-8px] bottom-[-8px] flex flex-col items-center px-[5px] w-[12px]" data-name="Bar and Status">
        {lineTop && (
          <div className="flex-1 flex items-center min-h-px w-full" data-name="Bar Top">
            <div className="bg-[var(--color-bg-disabled)] flex-1 h-full min-w-px" data-name="Bar Top" />
          </div>
        )}
        <div className="flex-1 flex items-center min-h-px w-full" data-name="Bar Bottom">
          {lineBottom && (
            <div className="bg-[var(--color-bg-disabled)] flex-1 h-full min-w-px" data-name="Bar Bottom" />
          )}
        </div>
      </div>
      {isHeader && (
        <div className="relative shrink-0 size-[24px]" data-name="Big Status">
          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-lg)] size-[20px] ${isDisabled ? 'bg-[#e5e5e6]' : 'bg-[#0064c5]'}`}
            data-name="Big Status"
          >
            <Status className="absolute inset-0" status={isDisabled ? 'Disable' : 'WIP'} />
          </div>
        </div>
      )}
      {!isHeader && (
        <div className="relative shrink-0 size-[24px]" data-name="Status">
          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[14px] ${isDisabled ? 'overflow-clip' : ''}`}
          >
            <Status status={isDisabled ? 'Disable' : 'WIP'} />
          </div>
        </div>
      )}
      <p
        className={`flex-1 font-['Sarabun',sans-serif] leading-[var(--line-height-default)] min-w-px not-italic text-[var(--font-size-body)] ${enable ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-disabled)]'}`}
        style={{
          fontWeight: isHeader && enable ? 'var(--font-weight-extrabold)' : 'var(--font-weight-bold)',
        }}
      >
        {text}
      </p>
      {(isSelected || isDisabledSelected) && (
        <div
          className={`h-[18px] rounded-[var(--radius-sm)] shrink-0 w-[4px] ${isSelected ? 'bg-[var(--color-primary-dark)]' : 'bg-[var(--color-bg-disabled)]'}`}
          data-name="Selected box"
        />
      )}
    </div>
  );
}
