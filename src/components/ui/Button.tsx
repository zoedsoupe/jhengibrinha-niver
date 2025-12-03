import "./Button.css";

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  className?: string;
}

export function Button({
  children,
  onClick,
  variant = "primary",
  size = "medium",
  className = "",
}: ButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onClick();
  };

  const handleTouch = (e: React.TouchEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onClick();
  };

  return (
    <button
      className={`button button--${variant} button--${size} ${className}`}
      onClick={handleClick}
      onTouchEnd={handleTouch}
      type="button"
    >
      {children}
    </button>
  );
}
