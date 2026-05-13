import styles from "./ModalCommand.module.css";

type ButtonConfig = {
  text: string;
  variant?: "Default" | "Primary";
  icon?: React.ReactNode;
};

type ModalCommandProps = {
  className?: string;
  buttons?: ButtonConfig[];
  layout?: "between" | "end" | "full";
  primaryText?: string;
  primaryIcon?: React.ReactNode;
  secondaryText?: string;
  showClose?: boolean;
  showSecondary?: boolean;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  onClose?: () => void;
};

export default function ModalCommand({
  className,
  buttons,
  layout = "between",
  primaryText = "Approve",
  primaryIcon,
  secondaryText = "Close",
  showClose = true,
  showSecondary = true,
  onPrimaryClick,
  onSecondaryClick,
  onClose,
}: ModalCommandProps) {
  const isBetween = layout === "between";
  const isEnd = layout === "end";
  const isFull = layout === "full";

  const renderButton = (config: ButtonConfig, isFullWidth = false) => {
    const isPrimary = config.variant === "Primary";
    return (
      <button
        className={`${styles.button} ${isPrimary ? styles.primary : styles.default} ${isFullWidth ? styles.fullWidth : ""}`}
        onClick={isPrimary ? onPrimaryClick : onSecondaryClick}
        type="button"
      >
        {isPrimary && config.icon && (
          <span className={styles.icon}>{config.icon || "[icon-left]"}</span>
        )}
        <span className={`${styles.text} ${isFullWidth ? styles.textFullWidth : ""}`}>
          {config.text}
        </span>
      </button>
    );
  };

  return (
    <div
      className={`${styles.command} ${isBetween ? styles.between : isEnd ? styles.end : ""} ${className || ""}`}
      data-name="Command"
    >
      {buttons ? (
        <div className={`${styles.buttonGroup} ${isFull ? styles.fullButtonGroup : ""}`}>
          {buttons.map((btn, i) => (
            <div key={i}>{renderButton(btn, isFull)}</div>
          ))}
        </div>
      ) : (
        <>
          {isBetween && showClose && (
            <div className={styles.leftSection}>
              <button
                className={`${styles.button} ${styles.default}`}
                onClick={onClose}
                type="button"
              >
                <span className={styles.text}>{secondaryText}</span>
              </button>
            </div>
          )}
          {isEnd ? (
            <div className={styles.rightSection}>
              {renderButton({ text: primaryText, variant: "Primary", icon: primaryIcon })}
            </div>
          ) : (
            <div className={`${styles.buttonGroup} ${isFull ? styles.fullButtonGroup : ""}`}>
              {showSecondary && (
                <button
                  className={`${styles.button} ${styles.default} ${isFull ? styles.fullWidth : ""}`}
                  onClick={onSecondaryClick}
                  type="button"
                >
                  <span className={`${styles.text} ${isFull ? styles.textFullWidth : ""}`}>
                    {secondaryText}
                  </span>
                </button>
              )}
              {renderButton({ text: primaryText, variant: "Primary", icon: primaryIcon }, isFull)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
