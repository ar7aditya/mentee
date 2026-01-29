import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import {
  Dashboard,
  People,
  School,
  AssignmentTurnedIn,
  Feedback,
  Settings,
  Logout,
} from "@mui/icons-material";
import { Trophy, BarChart3, Target, CheckSquare } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { UserRole } from "../types";

const DRAWER_WIDTH = 280;

interface NavigationItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

interface SidebarProps {
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onClose }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, logout } = useAuth();

  const navigationItems: NavigationItem[] = [
    {
      label: "Program Creation",
      path: "/admin/program-creation",
      icon: <AssignmentTurnedIn />,
      roles: [UserRole.Admin],
    },
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: <Dashboard />,
      roles: [UserRole.Admin, UserRole.Mentor, UserRole.Mentee],
    },
    {
      label: "Mentees Management",
      path: "/admin/mentees",
      icon: <School />,
      roles: [UserRole.Admin],
    },
    {
      label: "Mentor Mapping",
      path: "/admin/mentors",
      icon: <People />,
      roles: [UserRole.Admin],
    },
    {
      label: "Mentee's Learning",
      path: "/mentees-learning",
      icon: <AssignmentTurnedIn />,
      roles: [UserRole.Mentor],
    },
    {
      label: "Learning Journey",
      path: "/learning-journey",
      icon: <AssignmentTurnedIn />,
      roles: [UserRole.Mentee],
    },
    {
      label: "Hiring Decisions",
      path: "/hiring-decisions",
      icon: <CheckSquare size={20} />,
      roles: [UserRole.Admin],
    },
  ];

  const filteredItems = navigationItems.filter((item) =>
    currentUser ? item.roles.includes(currentUser.role) : false,
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          backgroundColor: theme.palette.background.paper,
          borderRight: `1px solid ${theme.palette.divider}`,
          color: theme.palette.text.primary,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          p: 2.5,
          borderBottom: `1px solid ${theme.palette.divider}`,
          textAlign: "center",
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 700, color: theme.palette.primary.main }}
        >
          Mentorship
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Portal
        </Typography>
      </Box>

      {/* Navigation */}
      <List sx={{ flex: 1, pt: 2 }}>
        {filteredItems.map((item) => {
          const selected = location.pathname === item.path;

          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={selected}
                onClick={() => {
                  navigate(item.path);
                  onClose?.();
                }}
                sx={{
                  mx: 1,
                  borderRadius: 1,
                  color: theme.palette.text.secondary,
                  "&.Mui-selected": {
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "rgba(250, 204, 21, 0.15)"
                        : "rgba(250, 204, 21, 0.2)",
                    color: theme.palette.primary.main,
                    fontWeight: 600,
                    "& .MuiListItemIcon-root": {
                      color: theme.palette.primary.main,
                    },
                  },
                  "&:hover": {
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "rgba(250, 204, 21, 0.1)"
                        : "rgba(250, 204, 21, 0.15)",
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* User & Logout */}
      <Box sx={{ borderTop: `1px solid ${theme.palette.divider}`, p: 2 }}>
        {currentUser && (
          <Box
            sx={{
              mb: 2,
              pb: 2,
              borderBottom: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Typography variant="caption" color="text.secondary">
              Logged in as
            </Typography>
            <Typography
              sx={{ color: theme.palette.primary.main, fontWeight: 600 }}
            >
              {currentUser.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {currentUser.role.charAt(0).toUpperCase() +
                currentUser.role.slice(1)}
            </Typography>
          </Box>
        )}

        <ListItem disablePadding>
          <ListItemButton
            onClick={handleLogout}
            sx={{
              borderRadius: 1,
              color: theme.palette.text.secondary,
              "&:hover": {
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? "rgba(239, 68, 68, 0.1)"
                    : "rgba(239, 68, 68, 0.15)",
                color: "#ef4444",
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </Box>
    </Drawer>
  );
};

export const SIDEBAR_WIDTH = DRAWER_WIDTH;
