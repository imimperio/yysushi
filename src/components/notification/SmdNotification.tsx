type StatusType = "WIP" | "remind";

type StatusItem = {
  type: StatusType;
};

type SmdNotificationProps = {
  className?: string;
  statuses?: StatusItem[];
};

function Status({ type }: { type: StatusType }) {
  const isRemind = type === "remind";

  return (
    <div
      className={`relative size-[8px] ${isRemind ? "overflow-clip" : ""}`}
      data-name="Status"
    >
      {/* Status Dot Base */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          backgroundColor: isRemind ? "var(--color-error)" : "var(--color-bg-timeline-wip)",
        }}
        data-name="Status Dot"
      />

      {/* Exclamation Icon for Remind */}
      {isRemind && (
        <div
          className="absolute inset-[20.42%_42.52%_20.42%_42.6%] flex items-center justify-center"
          data-name="exclamation"
        >
          <div
            className="h-full w-full text-[6px]"
            style={{ color: "var(--color-bg-white)" }}
          >
            !
          </div>
        </div>
      )}
    </div>
  );
}

export default function SmdNotification({ className, statuses = [] }: SmdNotificationProps) {
  const defaultStatuses: StatusItem[] = [
    { type: "WIP" },
    { type: "remind" },
    { type: "WIP" },
  ];

  const statusList = statuses.length > 0 ? statuses : defaultStatuses;

  return (
    <div className={className || "relative size-[28px] rounded-[12px]"} data-name="SMD_Notification">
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

      {/* Status Indicators */}
      {statusList.length > 0 && (
        <div
          className="absolute left-[20px] top-0 flex flex-col items-end justify-center gap-[2px] rounded-[30px]"
          data-name="Alert"
        >
          {/* Top Status Dot */}
          <div className="relative size-[8px] overflow-clip" data-name="Status">
            <div
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: "var(--color-bg-timeline-wip)" }}
              data-name="Status Dot"
            />
          </div>

          {/* Status List */}
          {statusList.map((status, index) => (
            <Status key={index} type={status.type} />
          ))}
        </div>
      )}
    </div>
  );
}
