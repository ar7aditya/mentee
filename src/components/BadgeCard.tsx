import React from 'react';
import { Box, Typography, Tooltip } from '@mui/material';
import { Badge } from '../types/index';

interface BadgeCardProps {
  badge: Badge;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
  onClick?: () => void;
}

const BadgeCard: React.FC<BadgeCardProps> = ({
  badge,
  size = 'medium',
  showLabel = true,
  onClick,
}) => {
  const sizeConfig = {
    small: { container: 60, icon: 24, labelSize: '0.7rem', gap: 0.5 },
    medium: { container: 90, icon: 36, labelSize: '0.85rem', gap: 0.75 },
    large: { container: 120, icon: 48, labelSize: '1rem', gap: 1 },
  };

  const config = sizeConfig[size];

  const rarityColors = {
    common: '#aaa',
    rare: '#4a90e2',
    epic: '#9b59b6',
    legendary: '#f39c12',
  };

  const content = (
    <Box
      onClick={onClick}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: config.gap,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.2s ease',
        '&:hover': onClick
          ? {
              transform: 'scale(1.05)',
            }
          : {},
      }}
    >
      <Box
        sx={{
          width: config.container,
          height: config.container,
          borderRadius: '50%',
          backgroundColor: `${rarityColors[badge.rarity]}20`,
          border: `2px solid ${rarityColors[badge.rarity]}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: config.icon,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box component="span">{badge.icon}</Box>

        {/* Rarity indicator ring */}
        <Box
          sx={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: `1px solid ${rarityColors[badge.rarity]}`,
            opacity: 0.5,
            boxSizing: 'border-box',
          }}
        />
      </Box>

      {showLabel && (
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            sx={{
              fontSize: config.labelSize,
              fontWeight: 600,
              color: '#fff',
              maxWidth: `${config.container}px`,
              wordBreak: 'break-word',
            }}
          >
            {badge.name}
          </Typography>
          <Typography
            sx={{
              fontSize: '0.65rem',
              color: rarityColors[badge.rarity],
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              mt: 0.25,
            }}
          >
            {badge.rarity}
          </Typography>
        </Box>
      )}
    </Box>
  );

  if (size === 'small') {
    return (
      <Tooltip title={badge.description} arrow>
        {content}
      </Tooltip>
    );
  }

  return content;
};

export default BadgeCard;
