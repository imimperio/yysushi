import './MenuTimelineStatus.css';

export interface MenuTimelineStatusProps {
  className?: string;
  status?: 'WIP' | 'Disable';
}

export default function MenuTimelineStatus({
  className,
  status = 'Disable',
}: MenuTimelineStatusProps) {
  return (
    <div
      className={[
        'menu-timeline-status',
        className,
        status === 'WIP' ? 'menu-timeline-status--wip' : 'menu-timeline-status--disable',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="menu-timeline-status__placeholder">
        {status === 'WIP' ? '[wip-icon]' : '[disable-icon]'}
      </span>
    </div>
  );
}
