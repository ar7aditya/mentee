import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  TextField,
  Typography,
  Container,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  useTheme,
} from "@mui/material";
import { Button } from "../components/Button";
import { ThemeToggle } from "../components/ThemeToggle";
import { useAuth } from "../context/AuthContext";
import { UserRole } from "../types/index";
import { mockUsers } from "../mocks/index";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, switchRole } = useAuth();
  const theme = useTheme();
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.Admin);
  const [isLoading, setIsLoading] = useState(false);

  const availableUsers = Object.entries(mockUsers).filter(
    ([_, user]) => user.role === selectedRole,
  );

  const handleLogin = async (userId: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    login(userId);
    setIsLoading(false);
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.palette.background.default,
        backgroundImage:
          theme.palette.mode === "dark"
            ? "radial-gradient(circle at 20% 50%, rgba(250, 204, 21, 0.1) 0%, transparent 50%)"
            : "radial-gradient(circle at 80% 20%, rgba(245, 158, 11, 0.05) 0%, transparent 50%)",
        position: "relative",
      }}
    >
      {/* Theme Toggle - Top Right */}
      <Box
        sx={{
          position: "absolute",
          top: 20,
          right: 20,
          zIndex: 10,
        }}
      >
        <ThemeToggle />
      </Box>

      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: 4,
            backgroundColor: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 3,
            boxShadow:
              theme.palette.mode === "dark"
                ? "0 4px 6px rgba(0, 0, 0, 0.4)"
                : "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}
        >
          {/* Logo */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: theme.palette.primary.main,
                mb: 1,
              }}
            >
              Mentorship Portal
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary }}
            >
              Sign in to continue
            </Typography>
          </Box>

          {/* Role Selection */}
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel sx={{ color: theme.palette.text.secondary }}>
              Select Role
            </InputLabel>
            <Select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as UserRole)}
              label="Select Role"
              sx={{
                color: theme.palette.text.primary,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.divider,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: theme.palette.primary.main,
                },
                "& .MuiSvgIcon-root": {
                  color: theme.palette.primary.main,
                },
              }}
            >
              <MenuItem value={UserRole.SuperAdmin}>Super Admin</MenuItem>
              <MenuItem value={UserRole.Admin}>Admin</MenuItem>
              <MenuItem value={UserRole.Mentor}>Mentor</MenuItem>
              <MenuItem value={UserRole.Mentee}>Mentee</MenuItem>
            </Select>
          </FormControl>

          {/* User Selection */}
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.text.secondary,
                mb: 2,
                fontWeight: 500,
              }}
            >
              Select User Account
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {availableUsers.map(([userId, user]) => (
                <Button
                  key={userId}
                  fullWidth
                  variant="outlined"
                  onClick={() => handleLogin(userId)}
                  isLoading={isLoading}
                  sx={{
                    color: theme.palette.text.secondary,
                    borderColor: theme.palette.divider,
                    "&:hover": {
                      backgroundColor:
                        theme.palette.mode === "dark"
                          ? "rgba(250, 204, 21, 0.1)"
                          : "rgba(245, 158, 11, 0.1)",
                      borderColor: theme.palette.primary.main,
                      color: theme.palette.primary.main,
                    },
                  }}
                >
                  {user.name}
                  <Typography
                    variant="caption"
                    sx={{ ml: 1, fontSize: "0.7rem" }}
                  >
                    ({user.email})
                  </Typography>
                </Button>
              ))}
            </Box>
          </Box>

          {/* Demo Info */}
          <Box
            sx={{
              p: 2,
              backgroundColor:
                theme.palette.mode === "dark"
                  ? "rgba(250, 204, 21, 0.05)"
                  : "rgba(245, 158, 11, 0.05)",
              border: `1px solid ${
                theme.palette.mode === "dark"
                  ? "rgba(250, 204, 21, 0.2)"
                  : "rgba(245, 158, 11, 0.2)"
              }`,
              borderRadius: 1,
              mt: 3,
              mb: 3,
            }}
          >
            <Typography
              variant="caption"
              sx={{ color: theme.palette.primary.main }}
            >
              ℹ️ Demo Mode
            </Typography>
            <Typography
              variant="caption"
              sx={{
                display: "block",
                color: theme.palette.text.secondary,
                mt: 0.5,
              }}
            >
              Select a role and user to login with mock credentials. All data is
              simulated.
            </Typography>
          </Box>

          {/* Registration Link */}
          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary }}
            >
              Don't have an account?{" "}
              <Typography
                component="span"
                sx={{
                  color: theme.palette.primary.main,
                  cursor: "pointer",
                  fontWeight: 600,
                  "&:hover": { textDecoration: "underline" },
                }}
                onClick={() => navigate("/register")}
              >
                Register here
              </Typography>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};
