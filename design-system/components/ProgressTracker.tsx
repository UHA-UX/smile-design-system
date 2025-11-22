import React from 'react';
import { colors, spacing, radii, typography } from '../tokens/design-tokens';
import { Badge } from './Badge';

export interface ProgressRequirement {
  label: string;
  goal: number;
  current: number;
  met: boolean;
  unit?: string;
}

export interface ProgressTrackerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'passed' | 'in-progress';
  requirements: ProgressRequirement[];
  hasPassed?: boolean;
  goalsMet?: number;
  totalGoals?: number;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  variant = 'in-progress',
  requirements,
  hasPassed = false,
  goalsMet = 0,
  totalGoals = 0,
  style,
  ...props
}) => {
  const isPassed = variant === 'passed' || hasPassed;

  const containerStyle: React.CSSProperties = {
    backgroundColor: colors.brand.stanfordWhite,
    borderRadius: radii.lg,
    padding: spacing.scale.lg,
    border: `2px solid ${isPassed ? colors.accent.green600 : colors.accent.yellow500}`,
    ...style,
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.scale.lg,
    paddingBottom: spacing.scale.md,
    borderBottom: `1px solid ${colors.gray.gray200}`,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: typography.heading.h3.fontSize,
    fontWeight: typography.heading.h3.fontWeight,
    fontFamily: typography.fontFamily,
    color: colors.gray.gray800,
    margin: 0,
  };

  const requirementsStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.scale.lg,
  };

  const requirementStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.scale.sm,
  };

  const requirementHeaderStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: typography.body.md.fontSize,
    fontWeight: typography.weights.medium,
    fontFamily: typography.fontFamily,
    color: colors.gray.gray800,
  };

  const valueStyle: React.CSSProperties = {
    fontSize: typography.body.sm.fontSize,
    fontFamily: typography.fontFamily,
    color: colors.gray.gray600,
  };

  const progressBarContainerStyle: React.CSSProperties = {
    width: '100%',
    height: 8,
    backgroundColor: colors.gray.gray200,
    borderRadius: radii.full,
    overflow: 'hidden',
  };

  return (
    <div style={containerStyle} {...props}>
      <div style={headerStyle}>
        <h3 style={titleStyle}>
          {isPassed ? 'Requirements Met' : 'Progress Tracker'}
        </h3>
        {isPassed ? (
          <Badge variant="success" size="sm" icon="fas fa-check-circle">
            Passed
          </Badge>
        ) : (
          <Badge variant="warning" size="sm">
            {goalsMet}/{totalGoals} Goals Met
          </Badge>
        )}
      </div>

      <div style={requirementsStyle}>
        {requirements.map((req, index) => {
          const percentage = Math.min((req.current / req.goal) * 100, 100);
          
          const progressBarStyle: React.CSSProperties = {
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: req.met ? colors.accent.green600 : colors.accent.yellow500,
            transition: 'width 0.3s ease',
          };

          return (
            <div key={index} style={requirementStyle}>
              <div style={requirementHeaderStyle}>
                <span style={labelStyle}>{req.label}</span>
                <span style={valueStyle}>
                  {req.current} / {req.goal} {req.unit || ''}
                  {req.met && (
                    <i 
                      className="fas fa-check-circle" 
                      style={{ 
                        color: colors.accent.green600, 
                        marginLeft: spacing.scale.sm 
                      }} 
                    />
                  )}
                </span>
              </div>
              <div style={progressBarContainerStyle}>
                <div style={progressBarStyle} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};


