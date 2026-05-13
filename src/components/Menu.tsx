type MenuProps = {
  className?: string;
  enable?: boolean;
  selected?: boolean;
  text?: string;
  type?: 'Sub head' | 'Header';
};

export default function Menu({
  className,
  enable = true,
  selected = false,
  text = '{Company}',
  type = 'Header',
}: MenuProps) {
  const isSelected = selected && enable;
  const isDisabledSelected = selected && !enable;
  const isDisabled = !enable;

  return (
    <div
      className={className || `flex items-center gap-[var(--spacing-4)] px-[var(--spacing-4)] py-[var(--spacing-6)] relative rounded-[var(--radius-md)] w-[194px] ${isSelected ? 'bg-[var(--color-bg-selected)]' : isDisabledSelected ? 'bg-[var(--color-bg-overlay-light)]' : ''}`}
    >
      {type === 'Header' && (
        <div className="relative shrink-0 size-[var(--spacing-16)]" data-name="Left icon">
          <span className="inline-block size-full text-center text-[var(--color-text-primary)]">
            {isDisabled ? '[folder-disabled]' : '[folder]'}
          </span>
        </div>
      )}
      {type === 'Sub head' && (
        <div className="relative shrink-0 size-[var(--spacing-16)]" data-name="Dot">
          <span className="inline-block size-full text-center">
            [dot]
          </span>
        </div>
      )}
      <p
        className={`flex-1 font-['Sarabun',sans-serif] leading-[var(--line-height-default)] min-w-px not-italic text-[var(--font-size-body)] ${enable ? `font-${type === 'Header' ? 'var(--font-weight-extrabold)' : 'var(--font-weight-bold)'} text-[var(--color-text-primary)]` : `font-${type === 'Header' ? 'var(--font-weight-extrabold)' : 'var(--font-weight-bold)'} text-[var(--color-text-disabled)]`}`}
      >
        {text}
      </p>
      {(isSelected || isDisabledSelected) && (
        <div
          className={`h-[18px] rounded-[var(--radius-sm)] shrink-0 w-[4px] ${isSelected ? 'bg-[var(--color-primary-dark)]' : 'bg-[var(--color-bg-disabled)]'}`}
          data-name="Selected box"
        />
      )}
      {type === 'Header' && !selected && (
        <div className="relative shrink-0 size-[var(--spacing-16)]" data-name="Right icon">
          <span className="inline-block size-full text-center">
            {isDisabled ? '[chevron-disabled]' : '[chevron]'}
          </span>
        </div>
      )}
    </div>
  );
}
