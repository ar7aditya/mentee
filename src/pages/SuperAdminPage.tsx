import React from "react";
import { Box, Typography, Paper } from "@mui/material";
import { MainLayout } from "../layouts/MainLayout";

const SuperAdminPage: React.FC = () => {
  return (
    <MainLayout>
      <Box maxWidth="lg" mx="auto" px={{ xs: 2, md: 4 }} py={4}>
        <Paper elevation={2} sx={{ p: 4, mb: 4 }}>
          <Typography
            variant="h4"
            fontWeight={700}
            color="primary.main"
            gutterBottom
          >
            Super Admin Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome, Super Admin! Here you can manage all aspects of the
            mentorship portal, including users, programs, and platform settings.
          </Typography>
        </Paper>
        {/* Add Super Admin features here */}
      </Box>
    </MainLayout>
  );
};

export default SuperAdminPage;
