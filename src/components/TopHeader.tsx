import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Typography,
  Select,
  FormControl,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Menu as MenuIcon } from "lucide-react";
import { SIDEBAR_WIDTH } from "./Sidebar";
import { useAuth } from "../context/AuthContext";
import { UserRole } from "../types";
import NotificationBell from "./NotificationBell";
import { ThemeToggle } from "./ThemeToggle";

interface TopHeaderProps {
  onMenuClick?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onMenuClick }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { currentUser, switchRole } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        marginLeft: { xs: 0, md: SIDEBAR_WIDTH },
        width: { xs: "100%", md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
        backgroundColor: theme.palette.background.paper,
        borderBottom: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.primary,
        zIndex: 1200,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: 2 }}>
        {isMobile && (
          <IconButton
            onClick={onMenuClick}
            sx={{ color: theme.palette.primary.main }}
          >
            <MenuIcon size={22} />
          </IconButton>
        )}

        <Typography variant="h6" fontWeight={700}>
          Welcome {currentUser?.name}
        </Typography>

        <Box display="flex" alignItems="center" gap={2}>
          <NotificationBell />
          <ThemeToggle />

          {!isMobile && (
            <FormControl size="small">
              <Select
                value={currentUser?.role}
                onChange={(e) => switchRole(e.target.value as UserRole)}
              >
                <MenuItem value={UserRole.Admin}>Admin</MenuItem>
                <MenuItem value={UserRole.Mentor}>Mentor</MenuItem>
                <MenuItem value={UserRole.Mentee}>Mentee</MenuItem>
              </Select>
            </FormControl>
          )}

          {currentUser && (
            <Avatar
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={{
                bgcolor: theme.palette.primary.main,
                color: theme.palette.getContrastText(
                  theme.palette.primary.main,
                ),
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              {getInitials(currentUser.name)}
            </Avatar>
          )}
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>Profile</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Settings</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};
