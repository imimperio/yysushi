type NotificationProps = {
  className?: string;
  count?: number;
};

export default function Notification({ className, count = 0 }: NotificationProps) {
  const showBadge = count > 0;
  const displayCount = count > 99 ? '99+' : count;

  return (
    <div className={className || "relative size-[28px] rounded-[12px]"} data-name="Notification">
      {/* Notification Icon */}
      <div className="absolute left-0 top-0 size-[28px]" data-name="Notification">
        <div className="absolute inset-[9.38%_16.67%]" data-name="Vector">
          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
              stroke="var(--color-text-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 8V14"
              stroke="var(--color-text-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 18H12.01"
              stroke="var(--color-text-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Badge Count */}
      {showBadge && (
        <div className="absolute left-[15px] top-[4px] size-[12px]" data-name="Big Status">
          <div
            className="absolute left-0 top-0 flex min-w-[12px] flex-col items-center justify-center rounded-[10px] px-[2px]"
            style={{ backgroundColor: "var(--color-error)" }}
            data-name="Count"
          >
            <div
              className="flex w-full shrink-0 flex-col justify-center text-center text-[8px] leading-[0] not-italic"
              style={{
                color: "var(--color-bg-white)",
                fontFamily: "var(--font-family-base)",
                fontWeight: "var(--font-weight-regular)",
              }}
              data-name="Count Text"
            >
              <p className="leading-[var(--line-height-default)]">{displayCount}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
