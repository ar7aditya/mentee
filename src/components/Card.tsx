import React from 'react';
import {
  Card as MuiCard,
  CardContent,
  CardHeader,
  CardProps,
  useTheme,
} from '@mui/material';

interface CustomCardProps extends CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const Card: React.FC<CustomCardProps> = ({
  title,
  subtitle,
  children,
  action,
  ...props
}) => {
  const theme = useTheme();

  return (
    <MuiCard
      {...props}
      sx={{
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          borderColor: theme.palette.primary.main,
          boxShadow:
            theme.palette.mode === 'dark'
              ? '0 8px 16px rgba(250, 204, 21, 0.1)'
              : '0 6px 12px rgba(0, 0, 0, 0.08)',
        },
        ...props.sx,
      }}
    >
      {title && (
        <CardHeader
          title={title}
          subheader={subtitle}
          action={action}
          titleTypographyProps={{ variant: 'h6' }}
          sx={{
            borderBottom: `1px solid ${theme.palette.divider}`,
            '& .MuiCardHeader-title': {
              color: theme.palette.primary.main,
              fontWeight: 600,
            },
            '& .MuiCardHeader-subheader': {
              color: theme.palette.text.secondary,
            },
          }}
        />
      )}
      <CardContent
        sx={{
          color: theme.palette.text.primary,
        }}
      >
        {children}
      </CardContent>
    </MuiCard>
  );
};
