import React, { useState } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Grid,
  useTheme,
} from '@mui/material';
import { MainLayout } from '../layouts/MainLayout';
import { Card } from '../components/Card';
import EngagementHeatmap from '../components/EngagementHeatmap';
import {
  mockEngagementMetrics,
  mockEngagementHeatmap,
  mockProfessionalismScores,
} from '../mocks';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const AnalyticsPage: React.FC = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState<
    'overview' | 'engagement' | 'professionalism' | 'risk'
  >('overview');

  const profScores = mockProfessionalismScores['intern1'];
  
  // Data validation checks
  const hasEngagementMetrics = mockEngagementMetrics && mockEngagementMetrics.length > 0;
  const hasProfScores = profScores && Object.keys(profScores).length > 0;

  return (
    <MainLayout>
      <Box>
        {/* ================= HEADER ================= */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight={700} color="text.primary" mb={1}>
            Analytics & Engagement
          </Typography>
          <Typography color="text.secondary">
            Track performance metrics and engagement patterns
          </Typography>
        </Box>

        {/* ================= TABS ================= */}
        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          sx={{
            mb: 3,
            borderBottom: `1px solid ${theme.palette.divider}`,
            '& .MuiTab-root': {
              color: theme.palette.text.secondary,
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 500,
            },
            '& .Mui-selected': {
              color: theme.palette.primary.main,
            },
            '& .MuiTabs-indicator': {
              backgroundColor: theme.palette.primary.main,
            },
          }}
        >
          <Tab label="Overview" value="overview" />
          <Tab label="Engagement" value="engagement" />
          <Tab label="Professionalism" value="professionalism" />
          <Tab label="Risk Analysis" value="risk" />
        </Tabs>

        {/* ================= OVERVIEW ================= */}
        {activeTab === 'overview' && hasEngagementMetrics && (
          <Grid container spacing={3}>
            {/* Engagement Trend */}
            <Grid item xs={12}>
              <Card title="Engagement Trend (Last 7 Days)">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockEngagementMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                    <XAxis dataKey="date" stroke={theme.palette.text.secondary} />
                    <YAxis domain={[0, 100]} stroke={theme.palette.text.secondary} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="overallScore"
                      stroke={theme.palette.primary.main}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </Grid>

            {/* Breakdown */}
            <Grid item xs={12} md={6}>
              <Card title="Engagement Breakdown">
                {[
                  { label: 'Task Completion', value: 80 },
                  { label: 'Feedback Engagement', value: 75 },
                  { label: 'Attendance', value: 95 },
                  { label: 'Communication', value: 88 },
                ].map((item, idx) => (
                  <Box key={idx} sx={{ mb: 2 }}>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography color="text.secondary">{item.label}</Typography>
                      <Typography color="primary" fontWeight={600}>
                        {item.value}%
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        height: 6,
                        backgroundColor: theme.palette.action.hover,
                        borderRadius: 1,
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        sx={{
                          height: '100%',
                          width: `${item.value}%`,
                          backgroundColor: theme.palette.primary.main,
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Card>
            </Grid>

            {/* Weekly Performance */}
            <Grid item xs={12} md={6}>
              <Card title="Weekly Performance">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart
                    data={[
                      { week: 'W1', engagement: 85 },
                      { week: 'W2', engagement: 78 },
                      { week: 'W3', engagement: 92 },
                      { week: 'W4', engagement: 65 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
                    <XAxis dataKey="week" stroke={theme.palette.text.secondary} />
                    <YAxis domain={[0, 100]} stroke={theme.palette.text.secondary} />
                    <Tooltip />
                    <Bar
                      dataKey="engagement"
                      fill={theme.palette.primary.main}
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* ================= ENGAGEMENT ================= */}
        {activeTab === 'engagement' && (
          <Card>
            <EngagementHeatmap data={mockEngagementHeatmap} />
          </Card>
        )}

        {/* ================= PROFESSIONALISM ================= */}
        {activeTab === 'professionalism' && hasProfScores && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card title="Professionalism Scores">
                {Object.entries(profScores)
                  .filter(([k]) => k !== 'overallRating')
                  .map(([key, value]) => (
                    <Box key={key} sx={{ mb: 2 }}>
                      <Typography color="text.secondary">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </Typography>
                      <Typography color="primary" fontWeight={600}>
                        {value}%
                      </Typography>
                    </Box>
                  ))}
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card title="Overall Rating">
                <Typography
                  fontSize="3rem"
                  fontWeight={700}
                  color={theme.palette.success.main}
                  textAlign="center"
                >
                  {profScores.overallRating}
                </Typography>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* ================= RISK ================= */}
        {activeTab === 'risk' && (
          <Card title="Risk Assessment">
            <Typography color="text.secondary">
              Intern is performing well with low risk indicators.
            </Typography>
          </Card>
        )}
      </Box>
    </MainLayout>
  );
};

export default AnalyticsPage;
