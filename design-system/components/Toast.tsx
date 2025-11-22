import React, { useEffect, useState } from 'react';
import { colors, spacing, radii, typography, shadows } from '../tokens/design-tokens';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastProps {
  variant?: ToastVariant;
  message: string;
  duration?: number; // milliseconds
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  icon?: string;
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  variant = 'info',
  message,
  duration = 3000,
  position = 'bottom-right',
  icon,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  // Variant styles
  const variantStyles: Record<ToastVariant, { bg: string; color: string; icon: string }> = {
    success: {
      bg: colors.accent.green600,
      color: colors.brand.stanfordWhite,
      icon: 'fas fa-check-circle',
    },
    error: {
      bg: colors.accent.red600,
      color: colors.brand.stanfordWhite,
      icon: 'fas fa-exclamation-circle',
    },
    info: {
      bg: colors.accent.blue600,
      color: colors.brand.stanfordWhite,
      icon: 'fas fa-info-circle',
    },
  };

  const variantConfig = variantStyles[variant];

  // Position styles
  const positionStyles: Record<typeof position, React.CSSProperties> = {
    'top-right': { top: spacing.scale.lg, right: spacing.scale.lg },
    'top-left': { top: spacing.scale.lg, left: spacing.scale.lg },
    'bottom-right': { bottom: spacing.scale.lg, right: spacing.scale.lg },
    'bottom-left': { bottom: spacing.scale.lg, left: spacing.scale.lg },
  };

  const toastStyle: React.CSSProperties = {
    position: 'fixed',
    ...positionStyles[position],
    backgroundColor: variantConfig.bg,
    color: variantConfig.color,
    padding: `${spacing.scale.md}px ${spacing.scale.lg}px`,
    borderRadius: radii.lg,
    boxShadow: shadows.lg,
    display: 'flex',
    alignItems: 'center',
    gap: spacing.scale.md,
    fontSize: typography.body.md.fontSize,
    fontFamily: typography.fontFamily,
    fontWeight: typography.weights.medium,
    zIndex: 9999,
    minWidth: 250,
    maxWidth: 400,
    animation: 'slideIn 0.3s ease',
  };

  const iconStyle: React.CSSProperties = {
    fontSize: typography.heading.h4.fontSize,
  };

  const closeButtonStyle: React.CSSProperties = {
    marginLeft: 'auto',
    background: 'none',
    border: 'none',
    color: variantConfig.color,
    cursor: 'pointer',
    padding: spacing.scale.xs,
    fontSize: typography.body.md.fontSize,
    opacity: 0.8,
  };

  return (
    <div style={toastStyle}>
      <i className={icon || variantConfig.icon} style={iconStyle} />
      <span style={{ flex: 1 }}>{message}</span>
      <button
        style={closeButtonStyle}
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        aria-label="Close"
      >
        <i className="fas fa-times" />
      </button>
    </div>
  );
};

// Toast Container for managing multiple toasts
export interface ToastContainerProps {
  toasts: Array<ToastProps & { id: string }>;
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  return (
    <>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={() => onRemove(toast.id)}
        />
      ))}
    </>
  );
};


