import styles from "./Modal.module.css";
import ModalHeader from "./ModalHeader";
import ModalCommand from "./ModalCommand";

type ModalProps = {
  children?: React.ReactNode;
  className?: string;
  description?: string;
  icon?: boolean;
  layout?: "between" | "end" | "full";
  onClose?: () => void;
  primaryText?: string;
  primaryIcon?: React.ReactNode;
  secondaryText?: string;
  showClose?: boolean;
  showContent?: boolean;
  showSecondary?: boolean;
  title?: string;
  variant?: "HeaderOnly" | "HeaderWithContent";
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  isOpen?: boolean;
};

export default function Modal({
  children,
  className,
  description,
  icon = true,
  layout = "between",
  onClose,
  primaryText = "Approve",
  primaryIcon,
  secondaryText = "Close",
  showClose = true,
  showContent = true,
  showSecondary = true,
  title = "What happen",
  variant = "HeaderOnly",
  onPrimaryClick,
  onSecondaryClick,
  isOpen = true,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className={`${styles.overlay}`}>
      <div className={`${styles.modal} ${className || ""}`} data-name="Modal">
        <div className={styles.contentWrapper}>
          <ModalHeader
            variant={variant}
            title={title}
            description={description}
            icon={icon}
            onClose={onClose}
            className={styles.header}
          />
          {showContent && (
            <div className={styles.contentArea}>
              {children}
            </div>
          )}
        </div>
        <div className={styles.divider}>
          <span className={styles.dividerLine}>[divider]</span>
        </div>
        <ModalCommand
          layout={layout}
          primaryText={primaryText}
          primaryIcon={primaryIcon}
          secondaryText={secondaryText}
          showClose={showClose}
          showSecondary={showSecondary}
          onClose={onClose}
          onPrimaryClick={onPrimaryClick}
          onSecondaryClick={onSecondaryClick}
        />
      </div>
    </div>
  );
}
