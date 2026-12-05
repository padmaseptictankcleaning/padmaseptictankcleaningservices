import type { MouseEventHandler, ReactNode } from 'react';

interface ActionButtonProps {
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'default' | 'call';
  onClick?: MouseEventHandler<HTMLElement>;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

export default function ActionButton({
  href,
  target,
  rel,
  type = 'button',
  variant = 'default',
  onClick,
  fullWidth = false,
  className = '',
  children,
}: ActionButtonProps) {
  if (variant === 'call') {
    const callClasses = `btn-17 ${fullWidth ? 'w-full' : ''} ${className}`.trim();
    if (href) {
      return (
        <a href={href} target={target} rel={rel} onClick={onClick} className={callClasses}>
          <span className="text-container">
            <span className="text">{children}</span>
          </span>
        </a>
      );
    }
    return (
      <button type={type} onClick={onClick} className={callClasses}>
        <span className="text-container">
          <span className="text">{children}</span>
        </span>
      </button>
    );
  }

  const classes = `uiverse-btn ${fullWidth ? 'w-full' : ''} ${className}`.trim();

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={classes}>
        <span className="uiverse-btn-lg">
          <span className="uiverse-btn-sl" />
          <span className="uiverse-btn-text">{children}</span>
        </span>
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      <span className="uiverse-btn-lg">
        <span className="uiverse-btn-sl" />
        <span className="uiverse-btn-text">{children}</span>
      </span>
    </button>
  );
}
