import React from "react";
import { Box, useMediaQuery, useTheme, Container } from "@mui/material";
import { TopHeader } from "../components/TopHeader";

interface SimpleLayoutProps {
  children: React.ReactNode;
}

export const SimpleLayout: React.FC<SimpleLayoutProps> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
    >
      {/* ================= Header ================= */}
      <TopHeader onMenuClick={() => {}} />

      {/* ================= Content Area ================= */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          overflowY: "auto",
          mt: { xs: 7, md: 8 },
          px: { xs: 2, sm: 3, md: 0 },
          py: 4,
          backgroundColor: theme.palette.background.default,
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 }, width: "100%" }}>
          {children}
        </Container>
      </Box>
    </Box>
  );
};
