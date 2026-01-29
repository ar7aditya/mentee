import React, { useState } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import { Sidebar, SIDEBAR_WIDTH } from "../components/Sidebar";
import { TopHeader } from "../components/TopHeader";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
    >
      {/* ================= Sidebar ================= */}
      <Box
        sx={{
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          display: { xs: sidebarOpen ? "block" : "none", md: "block" },
          position: { xs: "fixed", md: "relative" },
          inset: { xs: 0, md: "auto" },
          zIndex: { xs: 1300, md: "auto" },
          backgroundColor: theme.palette.background.paper,
        }}
      >
        <Sidebar onClose={() => isMobile && setSidebarOpen(false)} />
      </Box>

      {/* ================= Mobile Overlay ================= */}
      {isMobile && sidebarOpen && (
        <Box
          onClick={() => setSidebarOpen(false)}
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: 1200,
            backgroundColor:
              theme.palette.mode === "dark"
                ? "rgba(0,0,0,0.7)"
                : "rgba(0,0,0,0.35)",
          }}
        />
      )}

      {/* ================= Content Shell ================= */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0, // CRITICAL: prevents phantom columns
          display: "flex",
          flexDirection: "column",
          backgroundColor: theme.palette.background.default,
        }}
      >
        {/* Header */}
        <TopHeader onMenuClick={() => isMobile && setSidebarOpen(true)} />

        {/* ================= Page Container ================= */}
        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            width: "100%",
            overflowY: "auto",
            mt: { xs: 7, md: 8 },
            px: { xs: 2, sm: 3, md: 4 },
            pb: 4,
            backgroundColor: theme.palette.background.default,
          }}
        >
          {/* Enforced full-width boundary for all pages */}
          <Box sx={{ width: "100%", minWidth: 0 }}>{children}</Box>
        </Box>
      </Box>
    </Box>
  );
};
