import React from 'react';
import { IconButton, Tooltip, useTheme } from '@mui/material';
import { Sun, Moon } from 'lucide-react';
import { useThemeContext } from '../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { isDarkMode, toggleTheme } = useThemeContext();
  const theme = useTheme();

  return (
    <Tooltip title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
      <IconButton
        onClick={toggleTheme}
        sx={{
          color: theme.palette.text.primary,
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'rotate(20deg)',
            backgroundColor: theme.palette.action.hover,
          },
        }}
      >
        {isDarkMode ? (
          <Sun size={20} style={{ strokeWidth: 2.5 }} />
        ) : (
          <Moon size={20} style={{ strokeWidth: 2.5 }} />
        )}
      </IconButton>
    </Tooltip>
  );
};
