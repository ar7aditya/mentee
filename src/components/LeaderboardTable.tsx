import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Typography,
  Chip,
  useTheme,
} from '@mui/material';
import { Trophy, TrendingUp } from 'lucide-react';
import { LeaderboardEntry } from '../types';
import BadgeCard from './BadgeCard';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  currentUserId?: string;
}

const LeaderboardTable: React.FC<LeaderboardTableProps> = ({
  entries,
  currentUserId,
}) => {
  const theme = useTheme();

  const getMedalEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank;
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
        {/* Header */}
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: theme.palette.background.default,
              borderBottom: `2px solid ${theme.palette.divider}`,
            }}
          >
            {['Rank', 'Name', 'Score', 'Tasks', 'Streak', 'Badges'].map(
              (label, i) => (
                <TableCell
                  key={label}
                  align={i === 0 || i === 1 ? 'left' : 'center'}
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
              )
            )}
          </TableRow>
        </TableHead>

        {/* Body */}
        <TableBody>
          {entries.map(entry => {
            const isCurrentUser = entry.userId === currentUserId;
            const isTopThree = entry.rank <= 3;

            return (
              <TableRow
                key={entry.userId}
                sx={{
                  backgroundColor: isCurrentUser
                    ? theme.palette.mode === 'dark'
                      ? 'rgba(250, 204, 21, 0.12)'
                      : 'rgba(250, 204, 21, 0.18)'
                    : isTopThree
                    ? theme.palette.mode === 'dark'
                      ? 'rgba(250, 204, 21, 0.05)'
                      : 'rgba(250, 204, 21, 0.08)'
                    : 'transparent',
                  borderBottom: `1px solid ${theme.palette.divider}`,
                  '&:hover': {
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? 'rgba(250, 204, 21, 0.15)'
                        : 'rgba(250, 204, 21, 0.2)',
                  },
                  transition: 'background-color 0.2s ease',
                }}
              >
                {/* Rank */}
                <TableCell sx={{ p: '12px 16px' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      sx={{
                        color: isTopThree
                          ? theme.palette.primary.main
                          : theme.palette.text.secondary,
                        fontWeight: isTopThree ? 700 : 600,
                        fontSize: isTopThree ? '1.1rem' : '1rem',
                      }}
                    >
                      {getMedalEmoji(entry.rank)}
                    </Typography>
                    {isCurrentUser && (
                      <Chip
                        label="You"
                        size="small"
                        sx={{
                          backgroundColor: theme.palette.primary.main,
                          color: theme.palette.getContrastText(
                            theme.palette.primary.main
                          ),
                          fontWeight: 600,
                          height: 20,
                        }}
                      />
                    )}
                  </Box>
                </TableCell>

                {/* Name */}
                <TableCell sx={{ p: '12px 16px' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        backgroundColor: theme.palette.primary.main,
                        color: theme.palette.getContrastText(
                          theme.palette.primary.main
                        ),
                        fontWeight: 700,
                        fontSize: '0.9rem',
                      }}
                    >
                      {entry.avatar || entry.name.charAt(0)}
                    </Avatar>
                    <Typography
                      sx={{
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        color: theme.palette.text.primary,
                      }}
                    >
                      {entry.name}
                    </Typography>
                  </Box>
                </TableCell>

                {/* Score */}
                <TableCell align="center" sx={{ p: '12px 16px' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 0.5,
                    }}
                  >
                    <Trophy size={16} color={theme.palette.primary.main} />
                    <Typography
                      sx={{
                        color: theme.palette.text.primary,
                        fontWeight: 600,
                      }}
                    >
                      {entry.score.toLocaleString()}
                    </Typography>
                  </Box>
                </TableCell>

                {/* Tasks */}
                <TableCell align="center" sx={{ p: '12px 16px' }}>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      color: theme.palette.text.secondary,
                    }}
                  >
                    {entry.completedTasks}
                  </Typography>
                </TableCell>

                {/* Streak */}
                <TableCell align="center" sx={{ p: '12px 16px' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 0.5,
                    }}
                  >
                    <TrendingUp
                      size={14}
                      color={
                        entry.streakDays >= 20
                          ? theme.palette.primary.main
                          : theme.palette.text.secondary
                      }
                    />
                    <Typography
                      sx={{
                        fontWeight: 600,
                        color:
                          entry.streakDays >= 20
                            ? theme.palette.primary.main
                            : theme.palette.text.secondary,
                      }}
                    >
                      {entry.streakDays}d
                    </Typography>
                  </Box>
                </TableCell>

                {/* Badges */}
                <TableCell align="center" sx={{ p: '12px 16px' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: 0.5,
                      flexWrap: 'wrap',
                    }}
                  >
                    {entry.badges.slice(0, 3).map(badge => (
                      <BadgeCard
                        key={badge.id}
                        badge={badge}
                        size="small"
                        showLabel={false}
                      />
                    ))}
                    {entry.badges.length > 3 && (
                      <Typography
                        sx={{
                          color: theme.palette.text.secondary,
                          fontSize: '0.85rem',
                          alignSelf: 'center',
                          ml: 0.5,
                        }}
                      >
                        +{entry.badges.length - 3}
                      </Typography>
                    )}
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

export default LeaderboardTable;
