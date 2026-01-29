import React, { useState } from "react";
import { Box, Grid, Typography, Tabs, Tab, useTheme } from "@mui/material";
import { MainLayout } from "../layouts/MainLayout";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { StatusBadge } from "../components/StatusBadge";
import { mockLearningJourneys } from "../mocks";
import { useAuth } from "../context/AuthContext";
import { TaskStatus } from "../types";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => (
  <div role="tabpanel" hidden={value !== index}>
    {value === index && <Box>{children}</Box>}
  </div>
);

export const LearningJourneyPage: React.FC = () => {
  const theme = useTheme();
  const { currentUser } = useAuth();
  const [tabValue, setTabValue] = useState(0);

  const learningJourney = mockLearningJourneys.find((lj) =>
    currentUser?.role === "admin" ? true : lj.menteeId === currentUser?.id,
  );

  const displayJourney = learningJourney || mockLearningJourneys[0];

  const taskStats = {
    completed: displayJourney.tasks.filter(
      (t) => t.status === TaskStatus.Completed,
    ).length,
    inProgress: displayJourney.tasks.filter(
      (t) => t.status === TaskStatus.InProgress,
    ).length,
    pending: displayJourney.tasks.filter((t) => t.status === TaskStatus.Pending)
      .length,
  };

  const overallProgress = Math.round(
    (taskStats.completed / (displayJourney.tasks.length || 1)) * 100,
  );

  // Data checks for conditional rendering
  const hasStats = displayJourney.tasks.length > 0;
  const hasTasks = displayJourney.tasks && displayJourney.tasks.length > 0;

  return (
    <MainLayout>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Learning Journey
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Tasks and progress overview
        </Typography>
      </Box>

      {/* Task Statistics: Only render if there are tasks */}
      {hasStats && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card title="Completed">
              <Typography variant="h3" fontWeight={700} color="success.main">
                {taskStats.completed}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Tasks completed
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card title="In Progress">
              <Typography variant="h3" fontWeight={700} color="primary.main">
                {taskStats.inProgress}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Tasks ongoing
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card title="Pending">
              <Typography variant="h3" fontWeight={700} color="error.main">
                {taskStats.pending}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Tasks pending
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card title="Overall Progress">
              <Typography variant="h3" fontWeight={700} color="primary.main">
                {overallProgress}%
              </Typography>
              <Typography variant="caption" color="text.secondary">
                All tasks
              </Typography>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Tabs */}
      {hasTasks && (
        <Card>
          <Tabs
            value={tabValue}
            onChange={(_, v) => setTabValue(v)}
            sx={{
              borderBottom: `1px solid ${theme.palette.divider}`,
              "& .MuiTabs-indicator": {
                backgroundColor: theme.palette.primary.main,
              },
              "& .MuiTab-root": {
                color: theme.palette.text.secondary,
                fontWeight: 500,
                "&.Mui-selected": {
                  color: theme.palette.primary.main,
                },
              },
            }}
          >
            <Tab label="Tasks" />
          </Tabs>

          {/* Tasks */}
          <TabPanel value={tabValue} index={0}>
            <Box pt={2} display="flex" flexDirection="column" gap={1.5}>
              {displayJourney.tasks.map((task) => (
                <Box
                  key={task.id}
                  sx={{
                    p: 2.5,
                    bgcolor: theme.palette.background.paper,
                    borderRadius: 1,
                    borderLeft: `4px solid ${theme.palette.primary.main}`,
                    transition: "all 0.2s ease",
                    "&:hover": {
                      bgcolor: theme.palette.action.hover,
                    },
                  }}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    gap={2}
                    mb={1.5}
                  >
                    <Box flex={1}>
                      <Typography
                        variant="body2"
                        fontWeight={700}
                        color="primary.main"
                      >
                        {task.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {task.description}
                      </Typography>
                    </Box>
                    <StatusBadge status={task.status} size="small" />
                  </Box>

                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={1.5}
                  >
                    <Typography variant="caption" color="text.secondary">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        bgcolor: theme.palette.action.hover,
                        color: theme.palette.primary.main,
                        borderRadius: 1,
                        fontWeight: 500,
                      }}
                    >
                      {task.priority}
                    </Typography>
                  </Box>

                  <ProgressBar
                    value={task.progress}
                    showPercentage
                    height={6}
                  />
                </Box>
              ))}
            </Box>
          </TabPanel>
        </Card>
      )}
    </MainLayout>
  );
};
