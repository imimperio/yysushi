import { MenuTimelineStatus } from './MenuTimelineStatus';
import './MenuTimelineSubHeader.css';

export interface MenuTimelineSubHeaderProps {
  className?: string;
  enable?: boolean;
  lineBottom?: boolean;
  lineTop?: boolean;
  selected?: boolean;
  text?: string;
}

export default function MenuTimelineSubHeader({
  className,
  enable = true,
  lineBottom = true,
  lineTop = true,
  selected = false,
  text = '{Sub item}',
}: MenuTimelineSubHeaderProps) {
  const isNotEnable = !enable;
  const isSelectedAndEnabled = selected && enable;
  const isSelectedAndDisabled = selected && !enable;

  return (
    <div
      className={[
        'menu-timeline-sub-header',
        className,
        isNotEnable ? 'menu-timeline-sub-header--disabled' : '',
        selected ? 'menu-timeline-sub-header--selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Bar and Status */}
      <div className="menu-timeline-sub-header__bar-container">
        {lineTop && <div className="menu-timeline-sub-header__bar-top" />}
        <div className="menu-timeline-sub-header__status-wrapper">
          <div className="menu-timeline-sub-header__status-small">
            <MenuTimelineStatus
              className={
                enable
                  ? 'menu-timeline-sub-header__status-inner--enabled'
                  : 'menu-timeline-sub-header__status-inner--disabled'
              }
              status={enable ? 'WIP' : 'Disable'}
            />
          </div>
        </div>
        {lineBottom && <div className="menu-timeline-sub-header__bar-bottom" />}
      </div>

      {/* Text */}
      <p
        className={[
          'menu-timeline-sub-header__text',
          isNotEnable ? 'menu-timeline-sub-header__text--disabled' : '',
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
            'menu-timeline-sub-header__indicator',
            isSelectedAndEnabled
              ? 'menu-timeline-sub-header__indicator--active'
              : 'menu-timeline-sub-header__indicator--disabled',
          ]
            .filter(Boolean)
            .join(' ')}
        />
      )}
    </div>
  );
}
