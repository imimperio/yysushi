import { MenuTimelineStatus } from './MenuTimelineStatus';
import './MenuTimelineHeader.css';

export interface MenuTimelineHeaderProps {
  className?: string;
  enable?: boolean;
  lineBottom?: boolean;
  lineTop?: boolean;
  selected?: boolean;
  text?: string;
}

export default function MenuTimelineHeader({
  className,
  enable = true,
  lineBottom = true,
  lineTop = true,
  selected = false,
  text = '{Company}',
}: MenuTimelineHeaderProps) {
  const isNotEnable = !enable;
  const isSelectedAndEnabled = selected && enable;
  const isSelectedAndDisabled = selected && !enable;

  return (
    <div
      className={[
        'menu-timeline-header',
        className,
        isNotEnable ? 'menu-timeline-header--disabled' : '',
        selected ? 'menu-timeline-header--selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Bar and Status */}
      <div className="menu-timeline-header__bar-container">
        {lineTop && <div className="menu-timeline-header__bar-top" />}
        <div className="menu-timeline-header__status-wrapper">
          <div className="menu-timeline-header__status-big">
            <div
              className={[
                'menu-timeline-header__status-bg',
                isNotEnable
                  ? 'menu-timeline-header__status-bg--disabled'
                  : 'menu-timeline-header__status-bg--enabled',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {enable && (
                <span className="menu-timeline-header__status-placeholder">[wip-icon]</span>
              )}
              {isNotEnable && (
                <MenuTimelineStatus
                  className="menu-timeline-header__status-inner"
                  status="Disable"
                />
              )}
            </div>
          </div>
        </div>
        {lineBottom && <div className="menu-timeline-header__bar-bottom" />}
      </div>

      {/* Text */}
      <p
        className={[
          'menu-timeline-header__text',
          isNotEnable ? 'menu-timeline-header__text--disabled' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {text}
      </p>

      {/* Indicator */}
      {selected && (
        <div
          className={[
            'menu-timeline-header__indicator',
            isSelectedAndEnabled
              ? 'menu-timeline-header__indicator--active'
              : 'menu-timeline-header__indicator--disabled',
          ]
            .filter(Boolean)
            .join(' ')}
        />
      )}
    </div>
  );
}
