import React from 'react';
import { LinearProgress, Box, Typography, useTheme } from '@mui/material';

interface ProgressBarProps {
  value: number;
  label?: string;
  showPercentage?: boolean;
  color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  height?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  showPercentage = true,
  color = 'primary',
  height = 8,
}) => {
  const theme = useTheme();
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <Box sx={{ width: '100%' }}>
      {(label || showPercentage) && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 1,
          }}
        >
          {label && (
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.text.secondary,
                fontWeight: 500,
              }}
            >
              {label}
            </Typography>
          )}

          {showPercentage && (
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
              }}
            >
              {clampedValue}%
            </Typography>
          )}
        </Box>
      )}

      <LinearProgress
        variant="determinate"
        value={clampedValue}
        color={color}
        sx={{
          height,
          borderRadius: 4,
          backgroundColor: theme.palette.action.disabledBackground,
          '& .MuiLinearProgress-bar': {
            borderRadius: 4,
          },
        }}
      />
    </Box>
  );
};
