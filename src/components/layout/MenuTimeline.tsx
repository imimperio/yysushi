import './MenuTimeline.css';

type MenuTimelineType = 'Sub header' | 'Header';

export interface StatusProps {
  className?: string;
  status?: 'WIP' | 'Disable';
}

function Status({ className, status = 'Disable' }: StatusProps) {
  return (
    <div
      className={[
        'status',
        className,
        status === 'WIP' ? 'status--wip' : 'status--disable',
      ].join(' ')}
    >
      <span className="icon-placeholder">
        {status === 'WIP' ? '[wip-icon]' : '[disable-icon]'}
      </span>
    </div>
  );
}

export interface MenuTimelineProps {
  className?: string;
  enable?: boolean;
  lineBottom?: boolean;
  lineTop?: boolean;
  selected?: boolean;
  text?: string;
  type?: MenuTimelineType;
}

export default function MenuTimeline({
  className,
  enable = true,
  lineBottom = true,
  lineTop = true,
  selected = false,
  text = '{Company}',
  type = 'Header',
}: MenuTimelineProps) {
  const isSelectedAndEnabled = selected && enable;
  const isSelectedAndDisabled = selected && !enable;

  return (
    <div
      className={[
        'menu-timeline',
        className,
        `menu-timeline--${type.toLowerCase().replace(' ', '-')}`,
        enable ? 'menu-timeline--enabled' : 'menu-timeline--disabled',
        selected ? 'menu-timeline--selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Bar and Status */}
      <div className="menu-timeline__bar-container">
        {lineTop && <div className="menu-timeline__bar-top" />}
        <div className="menu-timeline__status-wrapper">
          {type === 'Header' && (
            <div className="menu-timeline__status-big">
              <div
                className={[
                  'menu-timeline__status-bg',
                  enable ? 'menu-timeline__status-bg--wip' : 'menu-timeline__status-bg--disable',
                ].join(' ')}
              >
                {enable && (
                  <span className="icon-placeholder icon-placeholder--status">[wip-icon]</span>
                )}
                {!enable && <Status className="menu-timeline__status-inner" />}
              </div>
            </div>
          )}

          {type === 'Sub header' && (
            <div className="menu-timeline__status-small">
              <Status
                className={enable ? 'menu-timeline__status-inner--wip' : 'menu-timeline__status-inner--disable'}
                status={enable ? 'WIP' : 'Disable'}
              />
            </div>
          )}
        </div>
        {lineBottom && <div className="menu-timeline__bar-bottom" />}
      </div>

      {/* Text */}
      <p className="menu-timeline__text">{text}</p>

      {/* Indicator */}
      {selected && (
        <div
          className={[
            'menu-timeline__indicator',
            isSelectedAndEnabled ? 'menu-timeline__indicator--active' : 'menu-timeline__indicator--disabled',
          ].join(' ')}
        />
      )}
    </div>
  );
}
