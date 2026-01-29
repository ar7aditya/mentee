import { createTheme } from "@mui/material/styles";

/* =========================================================
   DARK THEME (Default)
   ========================================================= */
export const darkTheme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#fbc600",
      dark: "#EAB308",
      light: "#FBBF24",
      contrastText: "#000000",
    },

    secondary: {
      main: "#000000",
      dark: "#000000",
      light: "#333333",
      contrastText: "#fbc600",
    },

    background: {
      default: "#0a0a0a",
      paper: "#1a1a1a",
    },

    text: {
      primary: "#ffffff",
      secondary: "#d1d5db",
    },

    divider: "#2a2a2a",

    /* ✅ ADDED – semantic colors (critical) */
    success: { main: "#10B981" },
    error: { main: "#EF4444" },
    warning: { main: "#FACC15" },
    info: { main: "#3B82F6" },
  },

  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',

    h1: { fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.02em" },
    h2: { fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.01em" },
    h3: { fontSize: "1.5rem", fontWeight: 600 },
    h4: { fontSize: "1.25rem", fontWeight: 600 },
    h5: { fontSize: "1rem", fontWeight: 600 },
    h6: { fontSize: "0.875rem", fontWeight: 600 },

    body1: { fontSize: "1rem", lineHeight: 1.5 },
    body2: { fontSize: "0.875rem", lineHeight: 1.5 },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
          padding: "8px 16px",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 4px 12px rgba(250, 204, 21, 0.2)",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#1a1a1a",
          backgroundImage: "none",
          border: "1px solid #2a2a2a",
          borderRadius: 12,
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.4)",
          transition: "all 0.2s ease",
          "&:hover": {
            borderColor: "#FACC15",
            boxShadow: "0 8px 16px rgba(250, 204, 21, 0.1)",
          },
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#1a1a1a",
          borderBottom: "1px solid #2a2a2a",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#0a0a0a",
          borderRight: "1px solid #2a2a2a",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

/* =========================================================
   LIGHT THEME
   ========================================================= */
export const lightTheme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#fbc600",
      dark: "#e4b407ff",
      light: "#FCD34D",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#1F2937",
      dark: "#111827",
      light: "#374151",
      contrastText: "#fbc600",
    },

    background: {
      default: "#F9FAFB",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#111827",
      secondary: "#6B7280",
    },

    divider: "#E5E7EB",

    success: { main: "#10B981" },
    error: { main: "#EF4444" },
    warning: { main: "#F59E0B" },
    info: { main: "#3B82F6" },
  },

  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',

    h1: { fontSize: "2.5rem", fontWeight: 700, color: "#111827" },
    h2: { fontSize: "2rem", fontWeight: 700, color: "#111827" },
    h3: { fontSize: "1.5rem", fontWeight: 600, color: "#111827" },
    h4: { fontSize: "1.25rem", fontWeight: 600, color: "#111827" },
    h5: { fontSize: "1rem", fontWeight: 600, color: "#111827" },
    h6: { fontSize: "0.875rem", fontWeight: 600, color: "#374151" },

    body1: { fontSize: "1rem", color: "#111827" },
    body2: { fontSize: "0.875rem", color: "#6B7280" },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
          border: "1px solid #E5E7EB",
          borderRadius: 12,
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          "&:hover": {
            borderColor: "#fbc600",
            boxShadow: "0 4px 12px rgba(245, 158, 11, 0.08)",
          },
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #E5E7EB",
          color: "#111827",
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#F9FAFB",
          borderRight: "1px solid #E5E7EB",
        },
      },
    },
  },
});
