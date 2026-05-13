import './MenuItem.css';

type MenuType = 'Sub head' | 'Header';

export interface MenuProps {
  className?: string;
  enable?: boolean;
  selected?: boolean;
  text?: string;
  type?: MenuType;
}

export default function MenuItem({
  className,
  enable = true,
  selected = false,
  text = '{Company}',
  type = 'Header',
}: MenuProps) {
  const isEnabledAndSelected = enable && selected;
  const isDisabledAndSelected = !enable && selected;

  return (
    <div
      className={[
        'menu-item',
        className,
        `menu-item--${type.toLowerCase().replace(' ', '-')}`,
        enable ? 'menu-item--enabled' : 'menu-item--disabled',
        selected ? 'menu-item--selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {type === 'Header' && (
        <div className="menu-item__icon-left">
          <span className="icon-placeholder">
            {enable ? '[folder-icon]' : '[folder-icon-gray]'}
          </span>
        </div>
      )}

      {type === 'Sub head' && (
        <div className="menu-item__icon-dot">
          <span className="icon-placeholder">[dot-icon]</span>
        </div>
      )}

      <p className="menu-item__text">{text}</p>

      {selected && (
        <div
          className={[
            'menu-item__indicator',
            isEnabledAndSelected ? 'menu-item__indicator--active' : 'menu-item__indicator--disabled',
          ].join(' ')}
        />
      )}

      {type === 'Header' && !selected && (
        <div className="menu-item__icon-right">
          <span className="icon-placeholder">
            {enable ? '[chevron-icon]' : '[chevron-icon-gray]'}
          </span>
        </div>
      )}
    </div>
  );
}
