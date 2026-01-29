import React from 'react';
import { Box, Typography, LinearProgress, useTheme } from '@mui/material';
import { TrendingUp } from 'lucide-react';

interface HireabilityScoreGaugeProps {
  score: number;
  isReady: boolean;
  showDetails?: boolean;
}

const HireabilityScoreGauge: React.FC<HireabilityScoreGaugeProps> = ({
  score,
  isReady,
  showDetails = true,
}) => {
  const theme = useTheme();

  const getScoreColor = (s: number) => {
    if (s >= 85) return '#4caf50';
    if (s >= 70) return '#8bc34a';
    if (s >= 50) return '#ffc107';
    return '#ff6b6b';
  };

  const getScoreLabel = (s: number) => {
    if (s >= 85) return 'Excellent';
    if (s >= 70) return 'Good';
    if (s >= 50) return 'Fair';
    return 'Needs Work';
  };

  const scoreColor = getScoreColor(score);

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Typography fontWeight={600} color="text.primary">
          Hireability Score
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography
            sx={{
              fontSize: '2rem',
              fontWeight: 700,
              color: scoreColor,
            }}
          >
            {score}%
          </Typography>
          <TrendingUp size={20} color={scoreColor} />
        </Box>
      </Box>

      {/* Status */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 1,
        }}
      >
        <Typography sx={{ fontSize: '0.85rem' }} color="text.secondary">
          {getScoreLabel(score)}
        </Typography>

        {isReady && (
          <Box
            sx={{
              backgroundColor: theme.palette.success.main,
              color: theme.palette.success.contrastText,
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            Ready for Hire
          </Box>
        )}
      </Box>

      {/* Main Progress */}
      <LinearProgress
        variant="determinate"
        value={score}
        sx={{
          height: 8,
          borderRadius: 1,
          backgroundColor: theme.palette.action.disabledBackground,
          '& .MuiLinearProgress-bar': {
            backgroundColor: scoreColor,
            borderRadius: 1,
          },
          mb: 2,
        }}
      />

      {/* Details */}
      {showDetails && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 1.5,
          }}
        >
          {[
            { label: 'Profile Completeness', value: 85, color: theme.palette.primary.main },
            { label: 'Skills Match', value: 90, color: '#4caf50' },
            { label: 'Experience Quality', value: 88, color: '#2196f3' },
            { label: 'Cultural Fit', value: 92, color: '#9c27b0' },
          ].map((item) => (
            <Box key={item.label}>
              <Typography
                sx={{ fontSize: '0.8rem', mb: 0.5 }}
                color="text.secondary"
              >
                {item.label}
              </Typography>

              <LinearProgress
                variant="determinate"
                value={item.value}
                sx={{
                  height: 6,
                  backgroundColor: theme.palette.action.disabledBackground,
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: item.color,
                  },
                }}
              />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default HireabilityScoreGauge;
