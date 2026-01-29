import React from 'react';
import { Chip, ChipProps, Box, useTheme } from '@mui/material';
import { TaskStatus } from '../types';

interface StatusBadgeProps extends Omit<ChipProps, 'color' | 'label'> {
  status: TaskStatus | 'Active' | 'On Leave' | 'Completed' | string;
  size?: 'small' | 'medium';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'small',
  ...props
}) => {
  const theme = useTheme();

  const getStatusColor = (
    status: string
  ): 'default' | 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success' => {
    switch (status) {
      case TaskStatus.Completed:
      case 'Completed':
        return 'success';
      case TaskStatus.InProgress:
      case 'In Progress':
        return 'primary';
      case TaskStatus.Pending:
        return 'warning';
      case 'Active':
        return 'success';
      case 'On Leave':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case TaskStatus.Completed:
      case 'Completed':
        return '✓';
      case TaskStatus.InProgress:
      case 'In Progress':
        return '◆';
      case TaskStatus.Pending:
        return '○';
      case 'Active':
        return '●';
      case 'On Leave':
        return '⊘';
      default:
        return '';
    }
  };

  const color = getStatusColor(status);
  const isDefault = color === 'default';

  return (
    <Chip
      icon={
        <Box
          component="span"
          sx={{
            fontSize: 12,
            ml: 0.5,
            color: isDefault
              ? theme.palette.text.secondary
              : 'inherit',
          }}
        >
          {getStatusIcon(status)}
        </Box>
      }
      label={status}
      color={color}
      size={size}
      variant="filled"
      sx={{
        fontWeight: 600,
        textTransform: 'capitalize',
        borderRadius: 1,

        ...(isDefault && {
          backgroundColor: theme.palette.action.selected,
          color: theme.palette.text.primary,
        }),
      }}
      {...props}
    />
  );
};
