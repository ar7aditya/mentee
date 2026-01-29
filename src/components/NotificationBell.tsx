import React, { useState } from 'react';
import {
  Badge as MUIBadge,
  IconButton,
  Popover,
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Button,
  useTheme,
} from '@mui/material';
import { Bell, Check, Trash2 } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import { Notification } from '../types';
import { useNavigate } from 'react-router-dom';

const NotificationBell: React.FC = () => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } =
    useNotifications();
  const navigate = useNavigate();

  const open = Boolean(anchorEl);
  const recentNotifications = notifications.slice(0, 5);

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.actionUrl) {
      navigate(notification.actionUrl);
      setAnchorEl(null);
    }
  };

  return (
    <>
      {/* Bell */}
      <IconButton
        onClick={e => setAnchorEl(e.currentTarget)}
        sx={{
          color: theme.palette.primary.main,
          '&:hover': {
            backgroundColor:
              theme.palette.mode === 'dark'
                ? 'rgba(250, 204, 21, 0.1)'
                : 'rgba(250, 204, 21, 0.15)',
          },
        }}
      >
        <MUIBadge badgeContent={unreadCount} color="warning" overlap="circular">
          <Bell size={20} />
        </MUIBadge>
      </IconButton>

      {/* Popover */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            borderRadius: 2,
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: theme.palette.background.paper,
            overflow: 'hidden',
          },
        }}
      >
        <Box
          sx={{
            width: 360,
            maxHeight: 480,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Header */}
          <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography
                variant="h6"
                sx={{ color: theme.palette.primary.main, fontWeight: 600 }}
              >
                Notifications
              </Typography>

              {unreadCount > 0 && (
                <Button
                  size="small"
                  onClick={markAllAsRead}
                  sx={{
                    color: theme.palette.primary.main,
                    fontSize: '0.75rem',
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor:
                        theme.palette.mode === 'dark'
                          ? 'rgba(250, 204, 21, 0.1)'
                          : 'rgba(250, 204, 21, 0.15)',
                    },
                  }}
                >
                  Mark all as read
                </Button>
              )}
            </Box>
          </Box>

          {/* Body */}
          {notifications.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="text.secondary">
                No notifications yet
              </Typography>
            </Box>
          ) : (
            <List sx={{ flex: 1, overflow: 'auto', p: 0 }}>
              {recentNotifications.map((notif, index) => (
                <React.Fragment key={notif.id}>
                  <ListItem
                    disablePadding
                    sx={{
                      backgroundColor: notif.read
                        ? 'transparent'
                        : theme.palette.mode === 'dark'
                        ? 'rgba(250, 204, 21, 0.08)'
                        : 'rgba(250, 204, 21, 0.15)',
                      '&:hover': {
                        backgroundColor:
                          theme.palette.mode === 'dark'
                            ? 'rgba(250, 204, 21, 0.12)'
                            : 'rgba(250, 204, 21, 0.2)',
                      },
                    }}
                  >
                    <ListItemButton
                      onClick={() => handleNotificationClick(notif)}
                      sx={{ py: 1.5, px: 2 }}
                    >
                      <ListItemText
                        primary={
                          <Typography
                            sx={{
                              fontSize: '0.95rem',
                              fontWeight: notif.read ? 400 : 600,
                              color: theme.palette.text.primary,
                              mb: 0.5,
                            }}
                          >
                            {notif.title}
                          </Typography>
                        }
                        secondary={
                          <Typography
                            sx={{
                              fontSize: '0.85rem',
                              color: theme.palette.text.secondary,
                              lineHeight: 1.4,
                            }}
                          >
                            {notif.message}
                          </Typography>
                        }
                      />

                      <Box sx={{ ml: 1, display: 'flex', gap: 0.5 }}>
                        {!notif.read && (
                          <IconButton
                            size="small"
                            onClick={e => {
                              e.stopPropagation();
                              markAsRead(notif.id);
                            }}
                            sx={{
                              color: theme.palette.primary.main,
                              '&:hover': {
                                backgroundColor:
                                  theme.palette.mode === 'dark'
                                    ? 'rgba(250, 204, 21, 0.1)'
                                    : 'rgba(250, 204, 21, 0.15)',
                              },
                            }}
                          >
                            <Check size={16} />
                          </IconButton>
                        )}

                        <IconButton
                          size="small"
                          onClick={e => {
                            e.stopPropagation();
                            deleteNotification(notif.id);
                          }}
                          sx={{
                            color: theme.palette.text.disabled,
                            '&:hover': { color: '#ef4444' },
                          }}
                        >
                          <Trash2 size={16} />
                        </IconButton>
                      </Box>
                    </ListItemButton>
                  </ListItem>

                  {index < recentNotifications.length - 1 && (
                    <Divider sx={{ borderColor: theme.palette.divider }} />
                  )}
                </React.Fragment>
              ))}
            </List>
          )}

          {/* Footer */}
          {notifications.length > 0 && (
            <Box sx={{ p: 1, borderTop: `1px solid ${theme.palette.divider}` }}>
              <Button
                fullWidth
                size="small"
                sx={{
                  color: theme.palette.primary.main,
                  textTransform: 'none',
                  fontSize: '0.85rem',
                  '&:hover': {
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? 'rgba(250, 204, 21, 0.1)'
                        : 'rgba(250, 204, 21, 0.15)',
                  },
                }}
              >
                View all notifications
              </Button>
            </Box>
          )}
        </Box>
      </Popover>
    </>
  );
};

export default NotificationBell;
