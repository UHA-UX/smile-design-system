import React from 'react';
import { colors, spacing, radii, typography } from '../tokens/design-tokens';
import { Button } from './Button';
import { LoadingSpinner } from './LoadingSpinner';

export type QRCodeVariant = 'loading' | 'loaded' | 'error';

export interface QRCodeSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: QRCodeVariant;
  qrCode?: string; // base64 image
  inviteUrl?: string;
  title?: string;
  errorMessage?: string;
  onCopy?: () => void;
  onDownload?: () => void;
}

export const QRCodeSection: React.FC<QRCodeSectionProps> = ({
  variant = 'loading',
  qrCode,
  inviteUrl,
  title = 'Invite QR Code',
  errorMessage = 'Failed to load QR code',
  onCopy,
  onDownload,
  style,
  ...props
}) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: spacing.scale.lg,
    padding: spacing.scale.lg,
    backgroundColor: colors.gray.gray50,
    borderRadius: radii.lg,
    ...style,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.heading.h4.fontSize,
    fontWeight: typography.heading.h4.fontWeight,
    fontFamily: typography.fontFamily,
    color: colors.gray.gray800,
    margin: 0,
  };

  const qrImageStyle: React.CSSProperties = {
    width: 200,
    height: 200,
    borderRadius: radii.md,
    backgroundColor: colors.brand.stanfordWhite,
    padding: spacing.scale.md,
  };

  const urlStyle: React.CSSProperties = {
    fontSize: typography.body.sm.fontSize,
    color: colors.gray.gray600,
    fontFamily: typography.fontFamily,
    wordBreak: 'break-all',
    textAlign: 'center',
    padding: spacing.scale.sm,
    backgroundColor: colors.brand.stanfordWhite,
    borderRadius: radii.sm,
    border: `1px solid ${colors.gray.gray200}`,
    maxWidth: 300,
  };

  const actionsStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.scale.sm,
    flexWrap: 'wrap',
    justifyContent: 'center',
  };

  const errorStyle: React.CSSProperties = {
    color: colors.accent.red600,
    fontSize: typography.body.md.fontSize,
    fontFamily: typography.fontFamily,
    textAlign: 'center',
  };

  return (
    <div style={containerStyle} {...props}>
      <h4 style={titleStyle}>{title}</h4>

      {variant === 'loading' && (
        <LoadingSpinner size="text-4xl" message="Generating QR code..." />
      )}

      {variant === 'loaded' && qrCode && (
        <>
          <img 
            src={qrCode} 
            alt="QR Code" 
            style={qrImageStyle}
          />
          {inviteUrl && (
            <div style={urlStyle}>{inviteUrl}</div>
          )}
          <div style={actionsStyle}>
            {onCopy && (
              <Button
                variant="ghost"
                size="sm"
                icon="fas fa-copy"
                onClick={onCopy}
              >
                Copy Link
              </Button>
            )}
            {onDownload && (
              <Button
                variant="ghost"
                size="sm"
                icon="fas fa-download"
                onClick={onDownload}
              >
                Download QR
              </Button>
            )}
          </div>
        </>
      )}

      {variant === 'error' && (
        <div style={errorStyle}>
          <i className="fas fa-exclamation-circle" style={{ marginRight: spacing.scale.sm }} />
          {errorMessage}
        </div>
      )}
    </div>
  );
};


