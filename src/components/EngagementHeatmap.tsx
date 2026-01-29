import React from 'react';
import { Box, Typography, Card as MUICard, Grid, useTheme } from '@mui/material';
import { EngagementHeatmap } from '../types';
import { TrendingUp, AlertCircle } from 'lucide-react';

interface EngagementHeatmapProps {
  data: EngagementHeatmap[];
  title?: string;
}

const EngagementHeatmapComponent: React.FC<EngagementHeatmapProps> = ({
  data,
  title = 'Engagement Heatmap',
}) => {
  const theme = useTheme();

  const getHeatColor = (value: number) => {
    if (value >= 85) return 'rgb(76, 175, 80)';
    if (value >= 70) return 'rgb(139, 195, 74)';
    if (value >= 50) return 'rgb(255, 193, 7)';
    if (value >= 30) return 'rgb(255, 152, 0)';
    return 'rgb(244, 67, 54)';
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '⚪';
    }
  };

  const maxValue = Math.max(...data.map(d => d.engagement));

  return (
    <Box>
      {/* Title */}
      <Typography
        sx={{
          fontWeight: 600,
          color: theme.palette.text.primary,
          mb: 2,
          fontSize: '1.1rem',
        }}
      >
        {title}
      </Typography>

      {/* Heatmap Grid */}
      <Grid container spacing={1} sx={{ mb: 3 }}>
        {data.map((item, index) => {
          const normalized = (item.engagement / maxValue) * 100;
          const color = getHeatColor(item.engagement);

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={`${item.weekNumber}-${index}`}>
              <MUICard
                sx={{
                  backgroundColor: theme.palette.background.paper,
                  border: `2px solid ${color}`,
                  borderRadius: 2,
                  p: 2,
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? 'rgba(255, 255, 255, 0.05)'
                        : 'rgba(0, 0, 0, 0.02)',
                    transform: 'translateY(-2px)',
                    boxShadow: `0 4px 12px ${color}40`,
                  },
                }}
              >
                {/* Header */}
                <Box sx={{ mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
                    Week {item.weekNumber}
                  </Typography>
                  <span>{getRiskIcon(item.riskLevel)}</span>
                </Box>

                {/* Engagement Metric */}
                <Box
                  sx={{
                    mb: 1.5,
                    p: 1,
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? `${color}20`
                        : `${color}15`,
                    borderRadius: 1,
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography
                      sx={{
                        color: theme.palette.text.secondary,
                        fontSize: '0.8rem',
                      }}
                    >
                      Engagement
                    </Typography>
                    <Typography
                      sx={{
                        color,
                        fontWeight: 700,
                        fontSize: '0.9rem',
                      }}
                    >
                      {item.engagement}%
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      height: 4,
                      backgroundColor: theme.palette.divider,
                      borderRadius: 1,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        height: '100%',
                        width: `${normalized}%`,
                        backgroundColor: color,
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </Box>
                </Box>

                {/* Sub-metrics */}
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.5 }}>
                  <Box>
                    <Typography
                      sx={{
                        color: theme.palette.text.disabled,
                        fontSize: '0.75rem',
                        mb: 0.25,
                      }}
                    >
                      Activity
                    </Typography>
                    <Typography
                      sx={{
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                        fontSize: '0.85rem',
                      }}
                    >
                      {item.activity}%
                    </Typography>
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        color: theme.palette.text.disabled,
                        fontSize: '0.75rem',
                        mb: 0.25,
                      }}
                    >
                      Feedback
                    </Typography>
                    <Typography
                      sx={{
                        color: '#2196f3',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                      }}
                    >
                      {item.feedback}
                    </Typography>
                  </Box>
                </Box>
              </MUICard>
            </Grid>
          );
        })}
      </Grid>

      {/* Legend */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          p: 2,
          backgroundColor: theme.palette.background.paper,
          borderRadius: 2,
          flexWrap: 'wrap',
          fontSize: '0.85rem',
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        {[
          { label: 'Excellent (85+)', color: 'rgb(76, 175, 80)' },
          { label: 'Good (50–84)', color: 'rgb(255, 193, 7)' },
          { label: 'Fair (30–49)', color: 'rgb(255, 152, 0)' },
          { label: 'Poor (<30)', color: 'rgb(244, 67, 54)' },
        ].map(item => (
          <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '2px',
                backgroundColor: item.color,
              }}
            />
            <Typography sx={{ color: theme.palette.text.secondary }}>
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default EngagementHeatmapComponent;
