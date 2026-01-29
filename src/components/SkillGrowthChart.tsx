import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  Typography,
  useTheme,
} from '@mui/material';
import { TrendingUp } from 'lucide-react';
import { SkillEndorsement } from '../types';

interface SkillGrowthChartProps {
  skills: SkillEndorsement[];
}

const SkillGrowthChart: React.FC<SkillGrowthChartProps> = ({ skills }) => {
  const theme = useTheme();

  const getProficiencyColor = (proficiency: string) => {
    switch (proficiency) {
      case 'Expert':
        return '#f39c12';
      case 'Advanced':
        return '#4caf50';
      case 'Intermediate':
        return '#2196f3';
      case 'Beginner':
        return '#9c27b0';
      default:
        return theme.palette.text.disabled;
    }
  };

  const getProficiencyValue = (proficiency: string) => {
    switch (proficiency) {
      case 'Beginner':
        return 25;
      case 'Intermediate':
        return 50;
      case 'Advanced':
        return 75;
      case 'Expert':
        return 100;
      default:
        return 0;
    }
  };

  return (
    <TableContainer
      sx={{
        backgroundColor: theme.palette.background.paper,
        borderRadius: 2,
        border: `1px solid ${theme.palette.divider}`,
        overflow: 'hidden',
      }}
    >
      <Table>
        {/* Table Head */}
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: theme.palette.background.default,
              borderBottom: `2px solid ${theme.palette.divider}`,
            }}
          >
            {['Skill', 'Proficiency', 'Endorsements', 'Growth'].map((label, i) => (
              <TableCell
                key={label}
                align={i === 0 ? 'left' : i === 3 ? 'right' : 'center'}
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  p: '12px 16px',
                }}
              >
                {label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        {/* Table Body */}
        <TableBody>
          {skills.map((skill, index) => {
            const proficiencyValue = getProficiencyValue(skill.proficiency);
            const proficiencyColor = getProficiencyColor(skill.proficiency);

            return (
              <TableRow
                key={`${skill.skillId}-${index}`}
                sx={{
                  borderBottom: `1px solid ${theme.palette.divider}`,
                  '&:hover': {
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? 'rgba(250, 204, 21, 0.05)'
                        : 'rgba(250, 204, 21, 0.08)',
                  },
                  transition: 'background-color 0.2s ease',
                }}
              >
                {/* Skill Name */}
                <TableCell sx={{ p: '12px 16px' }}>
                  <Typography
                    sx={{
                      fontWeight: 500,
                      color: theme.palette.text.primary,
                    }}
                  >
                    {skill.skillName}
                  </Typography>
                </TableCell>

                {/* Proficiency */}
                <TableCell align="center" sx={{ p: '12px 16px' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1,
                    }}
                  >
                    <LinearProgress
                      variant="determinate"
                      value={proficiencyValue}
                      sx={{
                        width: 80,
                        height: 6,
                        borderRadius: 1,
                        backgroundColor: theme.palette.divider,
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: proficiencyColor,
                        },
                      }}
                    />
                    <Typography
                      sx={{
                        color: proficiencyColor,
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        minWidth: 80,
                        textAlign: 'center',
                      }}
                    >
                      {skill.proficiency}
                    </Typography>
                  </Box>
                </TableCell>

                {/* Endorsements */}
                <TableCell align="center" sx={{ p: '12px 16px' }}>
                  <Chip
                    label={skill.endorsementCount}
                    size="small"
                    sx={{
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? 'rgba(250, 204, 21, 0.2)'
                          : 'rgba(250, 204, 21, 0.25)',
                      color: theme.palette.primary.main,
                      fontWeight: 600,
                      border: `1px solid ${theme.palette.primary.main}`,
                    }}
                  />
                </TableCell>

                {/* Growth */}
                <TableCell
                  align="right"
                  sx={{
                    p: '12px 16px',
                    color: '#4caf50',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      gap: 0.5,
                    }}
                  >
                    <TrendingUp size={16} />
                    <Typography sx={{ fontWeight: 600 }}>+12%</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default SkillGrowthChart;
