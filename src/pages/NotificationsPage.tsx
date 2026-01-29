import React, { useState } from 'react';
import { Box, Typography, Button, Tabs, Tab, Chip } from '@mui/material';
import { Trash2, CheckCheck } from 'lucide-react';
import { MainLayout } from '../layouts/MainLayout';
import { Card } from '../components/Card';
import { useNotifications } from '../context/NotificationContext';
import { NotificationType, Notification } from '../types/index';

const NotificationsPage: React.FC = () => {
  const { notifications, markAsRead, deleteNotification, markAllAsRead } = useNotifications();
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'archive'>(
    'all'
  );

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'unread') return !n.read;
    if (activeTab === 'archive') return n.read;
    return true;
  });

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.MilestoneReminder:
        return '🎯';
      case NotificationType.TaskDue:
        return '⏰';
      case NotificationType.TaskOverdue:
        return '⚠️';
      case NotificationType.FeedbackPending:
        return '💬';
      case NotificationType.BadgeEarned:
        return '🏆';
      case NotificationType.MentorshipUpdate:
        return '👥';
      default:
        return '📢';
    }
  };

  const getTypeColor = (type: NotificationType): 'default' | 'warning' | 'error' | 'success' => {
    switch (type) {
      case NotificationType.TaskOverdue:
        return 'error';
      case NotificationType.BadgeEarned:
        return 'success';
      case NotificationType.TaskDue:
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <MainLayout>
      <Box>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              mb: 1,
            }}
          >
            Notifications
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            Stay updated on milestones, tasks, and feedback
          </Typography>
        </Box>

        {/* Action Bar */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Tabs
            value={activeTab}
            onChange={(_, newValue) => setActiveTab(newValue)}
            sx={{
              '& .MuiTab-root': {
                color: 'text.secondary',
                fontWeight: 500,
                textTransform: 'none',
                fontSize: '0.95rem',
                '&.Mui-selected': {
                  color: 'primary.main',
                },
              },
              '& .MuiTabs-indicator': {
                backgroundColor: 'primary.main',
              },
            }}
          >
            <Tab label="All" value="all" />
            <Tab
              label={`Unread (${notifications.filter(n => !n.read).length})`}
              value="unread"
            />
            <Tab label="Archive" value="archive" />
          </Tabs>

          {notifications.length > 0 && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                onClick={markAllAsRead}
                startIcon={<CheckCheck size={16} />}
                sx={{
                  color: 'primary.main',
                  borderColor: 'primary.main',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                    borderColor: 'primary.main',
                  },
                }}
              >
                Mark all as read
              </Button>
            </Box>
          )}
        </Box>

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
          <Card title="No notifications">
            <Typography sx={{ color: 'text.secondary' }}>
              {activeTab === 'unread'
                ? 'You are all caught up! ✨'
                : activeTab === 'archive'
                  ? 'No archived notifications'
                  : 'No notifications yet'}
            </Typography>
          </Card>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {filteredNotifications.map(notification => (
              <Card
                key={notification.id}
                sx={{
                  backgroundColor: notification.read ? 'background.paper' : 'action.hover',
                  borderLeft: `4px solid ${notification.read ? 'divider' : 'primary.main'}`,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                    transform: 'translateX(4px)',
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 2,
                  }}
                >
                  {/* Icon & Content */}
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography sx={{ fontSize: '1.5rem' }}>
                        {getNotificationIcon(notification.type)}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: notification.read ? 500 : 700,
                          color: 'text.primary',
                          fontSize: '1rem',
                        }}
                      >
                        {notification.title}
                      </Typography>
                      {!notification.read && (
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: 'primary.main',
                            ml: 'auto',
                          }}
                        />
                      )}
                    </Box>

                    <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', mb: 1 }}>
                      {notification.message}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                      <Chip
                        label={notification.type.replace(/_/g, ' ').toUpperCase()}
                        size="small"
                        variant="outlined"
                        color={getTypeColor(notification.type)}
                        sx={{
                          borderColor:
                            getTypeColor(notification.type) === 'default'
                              ? 'primary.main'
                              : undefined,
                          color:
                            getTypeColor(notification.type) === 'default'
                              ? 'primary.main'
                              : undefined,
                        }}
                      />
                      <Typography sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                        {new Date(notification.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Actions */}
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {!notification.read && (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => markAsRead(notification.id)}
                        sx={{
                          color: 'primary.main',
                          borderColor: 'primary.main',
                          fontSize: '0.75rem',
                          textTransform: 'none',
                          '&:hover': {
                            backgroundColor: 'action.hover',
                          },
                        }}
                      >
                        Mark as read
                      </Button>
                    )}
                    <Button
                      size="small"
                      onClick={() => deleteNotification(notification.id)}
                      sx={{
                        color: 'text.secondary',
                        padding: '4px 8px',
                        minWidth: 'auto',
                        '&:hover': {
                          color: 'error.main',
                          backgroundColor: 'action.hover',
                        },
                      }}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
        )}
      </Box>
    </MainLayout>
  );
};

export default NotificationsPage;
