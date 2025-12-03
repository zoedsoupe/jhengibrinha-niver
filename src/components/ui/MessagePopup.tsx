import "./MessagePopup.css";

interface MessagePopupProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

export function MessagePopup({
  message,
  isVisible,
  onClose,
}: MessagePopupProps) {
  if (!isVisible) return null;

  return (
    <div className="message-popup-backdrop" onClick={onClose}>
      <div className="message-popup" onClick={(e) => e.stopPropagation()}>
        <p className="message-popup__text">{message}</p>
      </div>
    </div>
  );
}
