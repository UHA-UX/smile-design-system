import React from 'react';
import { colors, spacing, radii, shadows, typography } from '../tokens/design-tokens';
import { Button } from './Button';
import { Badge } from './Badge';

export type ActivityCardVariant = 'grid' | 'list';
export type ActivityType = 'Open Mode' | 'Exam Mode' | 'Case Mode' | 'Inquiry Mode';
export type PassStatus = 'passed' | 'in_progress' | null;

export interface ActivityStats {
  responses?: number;
  ratings?: number;
  attempts?: number;
  passRate?: number;
}

export interface ActivityAction {
  label: string;
  onClick: () => void;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'neutral' | 'ghost';
}

export interface ActivityCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ActivityCardVariant;
  title: string;
  description?: string;
  questionCount: number;
  activityType: ActivityType;
  stats?: ActivityStats;
  actions?: ActivityAction[];
  passStatus?: PassStatus;
  canEdit?: boolean;
  draggable?: boolean;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  variant = 'grid',
  title,
  description,
  questionCount,
  activityType,
  stats,
  actions = [],
  passStatus,
  canEdit = false,
  draggable = false,
  style,
  ...props
}) => {
  const isGrid = variant === 'grid';

  const cardStyle: React.CSSProperties = {
    backgroundColor: colors.brand.stanfordWhite,
    borderRadius: radii.lg,
    boxShadow: shadows.sm,
    padding: spacing.scale.lg,
    display: 'flex',
    flexDirection: isGrid ? 'column' : 'row',
    gap: spacing.scale.lg,
    ...(isGrid && {
      height: 'auto',
      minHeight: 280,
    }),
    transition: 'box-shadow 0.2s ease',
    ...style,
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.scale.sm,
    flex: isGrid ? 1 : 2,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.heading.h3.fontSize,
    fontWeight: typography.heading.h3.fontWeight,
    fontFamily: typography.fontFamily,
    color: colors.gray.gray800,
    lineHeight: typography.heading.h3.lineHeight,
    margin: 0,
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: typography.body.sm.fontSize,
    color: colors.gray.gray600,
    fontFamily: typography.fontFamily,
    lineHeight: typography.body.sm.lineHeight,
    margin: 0,
  };

  const metaStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.scale.sm,
    alignItems: 'center',
    flexWrap: 'wrap',
  };

  const statsContainerStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: isGrid ? '1fr 1fr' : 'repeat(4, 1fr)',
    gap: spacing.scale.md,
    padding: `${spacing.scale.md}px 0`,
    borderTop: `1px solid ${colors.gray.gray200}`,
    borderBottom: `1px solid ${colors.gray.gray200}`,
  };

  const statStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.scale.xs,
  };

  const statLabelStyle: React.CSSProperties = {
    fontSize: typography.body.xs.fontSize,
    color: colors.gray.gray600,
    fontFamily: typography.fontFamily,
  };

  const statValueStyle: React.CSSProperties = {
    fontSize: typography.body.md.fontSize,
    fontWeight: typography.weights.semibold,
    color: colors.gray.gray800,
    fontFamily: typography.fontFamily,
  };

  const actionsStyle: React.CSSProperties = {
    display: 'flex',
    gap: spacing.scale.sm,
    flexWrap: 'wrap',
    marginTop: 'auto',
  };

  return (
    <div style={cardStyle} {...props}>
      {draggable && (
        <div style={{ 
          cursor: 'grab', 
          color: colors.gray.gray400,
          display: 'flex',
          alignItems: 'center',
        }}>
          <i className="fas fa-grip-vertical" />
        </div>
      )}
      
      <div style={headerStyle}>
        <h3 style={titleStyle}>{title}</h3>
        
        {description && <p style={descriptionStyle}>{description}</p>}
        
        <div style={metaStyle}>
          <Badge variant="info" size="sm">
            {questionCount} {questionCount === 1 ? 'Question' : 'Questions'}
          </Badge>
          <Badge variant="neutral" size="sm">
            {activityType}
          </Badge>
          {passStatus === 'passed' && (
            <Badge variant="success" size="sm" icon="fas fa-check-circle">
              Passed
            </Badge>
          )}
          {passStatus === 'in_progress' && (
            <Badge variant="warning" size="sm">
              In Progress
            </Badge>
          )}
        </div>

        {stats && (
          <div style={statsContainerStyle}>
            {stats.responses !== undefined && (
              <div style={statStyle}>
                <span style={statLabelStyle}>Responses</span>
                <span style={statValueStyle}>{stats.responses}</span>
              </div>
            )}
            {stats.ratings !== undefined && (
              <div style={statStyle}>
                <span style={statLabelStyle}>Ratings</span>
                <span style={statValueStyle}>{stats.ratings}</span>
              </div>
            )}
            {stats.attempts !== undefined && (
              <div style={statStyle}>
                <span style={statLabelStyle}>Attempts</span>
                <span style={statValueStyle}>{stats.attempts}</span>
              </div>
            )}
            {stats.passRate !== undefined && (
              <div style={statStyle}>
                <span style={statLabelStyle}>Pass Rate</span>
                <span style={statValueStyle}>{stats.passRate}%</span>
              </div>
            )}
          </div>
        )}

        {actions.length > 0 && (
          <div style={actionsStyle}>
            {actions.map((action, index) => (
              <Button
                key={index}
                variant={action.variant || 'ghost'}
                size="sm"
                icon={action.icon}
                onClick={action.onClick}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


