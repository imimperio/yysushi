import styles from "./ModalHeader.module.css";

type ModalHeaderProps = {
  className?: string;
  description?: string;
  icon?: boolean;
  title?: string;
  variant?: "HeaderOnly" | "HeaderWithContent";
  onClose?: () => void;
};

export default function ModalHeader({
  className,
  description = "",
  icon = true,
  title = "What happen",
  variant = "HeaderOnly",
  onClose,
}: ModalHeaderProps) {
  const isHeaderWithContent = variant === "HeaderWithContent";

  return (
    <div
      className={`${styles.header} ${className || ""}`}
    >
      <div className={styles.titleSection}>
        <div className={styles.titleContainer}>
          <p className={styles.title}>{title}</p>
        </div>
        {isHeaderWithContent && description && (
          <div className={styles.descriptionContainer}>
            <p className={styles.description}>
              {description}
            </p>
          </div>
        )}
      </div>
      {isHeaderWithContent && icon && (
        <div className={styles.icon} data-name="Alert">
          <span className={styles.iconPlaceholder}>[icon-alert]</span>
        </div>
      )}
      <div className={styles.closeButton} data-name="Close-or-Reject" onClick={onClose}>
        <span className={styles.iconPlaceholder}>[icon-close]</span>
      </div>
    </div>
  );
}
