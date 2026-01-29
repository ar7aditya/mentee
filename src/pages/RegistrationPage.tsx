import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button as MUIButton,
  Alert,
  Container,
  Paper,
  Step,
  Stepper,
  StepLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { ThemeToggle } from "../components/ThemeToggle";
import { UserRole, MenteeStatus } from "../types/index";

const steps = [
  "Account Details",
  "Profile Information",
  "Terms & Compliance",
  "Confirm",
];

interface RegistrationFormData {
  // Account Details
  email: string;
  password: string;
  confirmPassword: string;

  // Profile Information
  fullName: string;
  role: UserRole;
  department: string;
  targetRole?: string;

  // Compliance
  agreedToNDA: boolean;
  agreedToTerms: boolean;
}

interface FormErrors {
  [key: string]: string;
}

export const RegistrationPage: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<RegistrationFormData>({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    role: UserRole.Mentee,
    department: "",
    targetRole: "",
    agreedToNDA: false,
    agreedToTerms: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};

    if (step === 0) {
      // Validate account details
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!validateEmail(formData.email)) {
        newErrors.email = "Invalid email format";
      }
      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (formData.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    } else if (step === 1) {
      // Validate profile information
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full name is required";
      }
      if (!formData.department.trim()) {
        newErrors.department = "Department is required";
      }
      if (formData.role === UserRole.Mentee && !formData.targetRole?.trim()) {
        newErrors.targetRole = "Target role is required for mentees";
      }
    } else if (step === 2) {
      // Validate compliance
      if (!formData.agreedToNDA) {
        newErrors.agreedToNDA = "You must agree to the NDA";
      }
      if (!formData.agreedToTerms) {
        newErrors.agreedToTerms = "You must agree to the Terms of Service";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSelectChange = (name: string, value: UserRole) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = () => {
    if (validateStep(2)) {
      // Mock registration - in real app, send to backend
      console.log("Registration submitted:", formData);
      setSuccessMessage("Registration successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          theme.palette.mode === "dark"
            ? "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)"
            : "linear-gradient(135deg, #F9FAFB 0%, #F3F4F6 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: 4,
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
          elevation={3}
          sx={{
            p: 4,
            backgroundColor: theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 2,
            boxShadow:
              theme.palette.mode === "dark"
                ? "0 4px 6px rgba(0, 0, 0, 0.4)"
                : "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}
        >
          {/* Header */}
          <Box sx={{ mb: 4, textAlign: "center" }}>
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, color: theme.palette.primary.main, mb: 1 }}
            >
              Join the Program
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary }}
            >
              Create your account and start your mentorship journey
            </Typography>
          </Box>

          {/* Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel
                  sx={{
                    "& .MuiStepLabel-label": {
                      color: theme.palette.text.secondary,
                    },
                  }}
                >
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Success Message */}
          {successMessage && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {successMessage}
            </Alert>
          )}

          {/* Step 0: Account Details */}
          {activeStep === 0 && (
            <Box>
              <Typography variant="h6" sx={{ color: "#FACC15", mb: 2 }}>
                Create Your Account
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        color: "#ffffff",
                        "& fieldset": { borderColor: "#2a2a2a" },
                        "&:hover fieldset": { borderColor: "#FACC15" },
                      },
                      "& .MuiInputBase-input::placeholder": {
                        color: "#9ca3af",
                        opacity: 1,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    error={!!errors.password}
                    helperText={errors.password || "Minimum 8 characters"}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        color: "#ffffff",
                        "& fieldset": { borderColor: "#2a2a2a" },
                        "&:hover fieldset": { borderColor: "#FACC15" },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        color: "#ffffff",
                        "& fieldset": { borderColor: "#2a2a2a" },
                        "&:hover fieldset": { borderColor: "#FACC15" },
                      },
                    }}
                  />
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Step 1: Profile Information */}
          {activeStep === 1 && (
            <Box>
              <Typography variant="h6" sx={{ color: "#FACC15", mb: 2 }}>
                Profile Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    error={!!errors.fullName}
                    helperText={errors.fullName}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        color: "#ffffff",
                        "& fieldset": { borderColor: "#2a2a2a" },
                        "&:hover fieldset": { borderColor: "#FACC15" },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" sx={{ color: "#d1d5db", mb: 1 }}>
                    Select Your Role
                  </Typography>
                  <Select
                    fullWidth
                    value={formData.role}
                    onChange={(e) =>
                      handleSelectChange("role", e.target.value as UserRole)
                    }
                    sx={{
                      color: "#ffffff",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#2a2a2a",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#FACC15",
                      },
                    }}
                  >
                    <MenuItem value={UserRole.Mentee}>Mentee</MenuItem>
                    <MenuItem value={UserRole.Mentor}>Mentor</MenuItem>
                    <MenuItem value={UserRole.Admin}>Admin</MenuItem>
                  </Select>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Department"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    error={!!errors.department}
                    helperText={errors.department}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        color: "#ffffff",
                        "& fieldset": { borderColor: "#2a2a2a" },
                        "&:hover fieldset": { borderColor: "#FACC15" },
                      },
                    }}
                  />
                </Grid>
                {formData.role === UserRole.Mentee && (
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Target Role (e.g., Software Engineer, Product Manager)"
                      name="targetRole"
                      value={formData.targetRole}
                      onChange={handleInputChange}
                      error={!!errors.targetRole}
                      helperText={errors.targetRole}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          color: "#ffffff",
                          "& fieldset": { borderColor: "#2a2a2a" },
                          "&:hover fieldset": { borderColor: "#FACC15" },
                        },
                      }}
                    />
                  </Grid>
                )}
              </Grid>
            </Box>
          )}

          {/* Step 2: Compliance */}
          {activeStep === 2 && (
            <Box>
              <Typography variant="h6" sx={{ color: "#FACC15", mb: 2 }}>
                Terms & Compliance
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* NDA */}
                <Paper
                  sx={{
                    p: 2,
                    backgroundColor: "#0a0a0a",
                    border: "1px solid #2a2a2a",
                    borderRadius: 1,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "#FACC15", mb: 1 }}
                  >
                    Non-Disclosure Agreement (NDA)
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#d1d5db", display: "block", mb: 2 }}
                  >
                    You agree not to disclose proprietary information, trade
                    secrets, or confidential business information learned during
                    this program to any third party without authorization.
                  </Typography>
                  <FormControlLabel
                    control={
                      <Radio
                        checked={formData.agreedToNDA}
                        onChange={handleCheckboxChange}
                        name="agreedToNDA"
                      />
                    }
                    label={
                      <Typography variant="body2" sx={{ color: "#ffffff" }}>
                        I agree to the NDA
                      </Typography>
                    }
                  />
                  {errors.agreedToNDA && (
                    <Typography variant="caption" sx={{ color: "#ef4444" }}>
                      {errors.agreedToNDA}
                    </Typography>
                  )}
                </Paper>

                {/* Terms */}
                <Paper
                  sx={{
                    p: 2,
                    backgroundColor: "#0a0a0a",
                    border: "1px solid #2a2a2a",
                    borderRadius: 1,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "#FACC15", mb: 1 }}
                  >
                    Terms of Service
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "#d1d5db", display: "block", mb: 2 }}
                  >
                    You agree to comply with all program rules, maintain
                    professional conduct, and participate actively in the
                    mentorship program. You will respect the intellectual
                    property rights of others and maintain the integrity of the
                    program.
                  </Typography>
                  <FormControlLabel
                    control={
                      <Radio
                        checked={formData.agreedToTerms}
                        onChange={handleCheckboxChange}
                        name="agreedToTerms"
                      />
                    }
                    label={
                      <Typography variant="body2" sx={{ color: "#ffffff" }}>
                        I agree to the Terms of Service
                      </Typography>
                    }
                  />
                  {errors.agreedToTerms && (
                    <Typography variant="caption" sx={{ color: "#ef4444" }}>
                      {errors.agreedToTerms}
                    </Typography>
                  )}
                </Paper>
              </Box>
            </Box>
          )}

          {/* Step 3: Confirmation */}
          {activeStep === 3 && (
            <Box>
              <Typography variant="h6" sx={{ color: "#FACC15", mb: 2 }}>
                Review Your Information
              </Typography>
              <Paper
                sx={{
                  p: 2,
                  backgroundColor: "#0a0a0a",
                  border: "1px solid #2a2a2a",
                  borderRadius: 1,
                }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Box>
                      <Typography variant="caption" sx={{ color: "#9ca3af" }}>
                        Email
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "#FACC15", fontWeight: 600 }}
                      >
                        {formData.email}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box>
                      <Typography variant="caption" sx={{ color: "#9ca3af" }}>
                        Full Name
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "#FACC15", fontWeight: 600 }}
                      >
                        {formData.fullName}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box>
                      <Typography variant="caption" sx={{ color: "#9ca3af" }}>
                        Role
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "#FACC15", fontWeight: 600 }}
                      >
                        {formData.role.charAt(0).toUpperCase() +
                          formData.role.slice(1)}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box>
                      <Typography variant="caption" sx={{ color: "#9ca3af" }}>
                        Department
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "#FACC15", fontWeight: 600 }}
                      >
                        {formData.department}
                      </Typography>
                    </Box>
                  </Grid>
                  {formData.targetRole && (
                    <Grid item xs={12}>
                      <Box>
                        <Typography variant="caption" sx={{ color: "#9ca3af" }}>
                          Target Role
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "#FACC15", fontWeight: 600 }}
                        >
                          {formData.targetRole}
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                </Grid>
              </Paper>
              <Alert severity="info" sx={{ mt: 2 }}>
                Please review your information above. You can go back to make
                changes.
              </Alert>
            </Box>
          )}

          {/* Navigation Buttons */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              gap: 2,
              mt: 4,
            }}
          >
            <MUIButton
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{
                color: "#FACC15",
                borderColor: "#FACC15",
                "&:hover": { backgroundColor: "rgba(250, 204, 21, 0.1)" },
              }}
              variant="outlined"
            >
              Back
            </MUIButton>

            {activeStep === steps.length - 1 ? (
              <MUIButton
                variant="contained"
                onClick={handleSubmit}
                sx={{
                  backgroundColor: "#FACC15",
                  color: "#000000",
                  fontWeight: 700,
                  "&:hover": { backgroundColor: "#e8bb12" },
                }}
              >
                Complete Registration
              </MUIButton>
            ) : (
              <MUIButton
                variant="contained"
                onClick={handleNext}
                sx={{
                  backgroundColor: "#FACC15",
                  color: "#000000",
                  fontWeight: 700,
                  "&:hover": { backgroundColor: "#e8bb12" },
                }}
              >
                Next
              </MUIButton>
            )}
          </Box>

          {/* Login Link */}
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography variant="body2" sx={{ color: "#d1d5db" }}>
              Already have an account?{" "}
              <Typography
                component="span"
                sx={{
                  color: "#FACC15",
                  cursor: "pointer",
                  fontWeight: 600,
                  "&:hover": { textDecoration: "underline" },
                }}
                onClick={() => navigate("/login")}
              >
                Sign in here
              </Typography>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default RegistrationPage;
