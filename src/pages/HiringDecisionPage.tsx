import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Card as MUICard,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Alert,
  Chip,
  Avatar,
  useTheme,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { Card } from "../components/Card";
import {
  mockMentees,
  mockPerformancePortfolios,
  mockMentorshipPrograms,
} from "../mocks";
import { useAuth } from "../context/AuthContext";
import { useHiring, HiringDecision } from "../context/HiringContext";
import {
  CheckCircle,
  AlertCircle,
  Clock,
  TrendingUp,
  ChevronDown,
} from "lucide-react";

interface DecisionDialogData {
  menteeId: string;
  menteeName: string;
  decision: HiringDecision;
  reason: string;
  notes: string;
  position?: string;
  salary?: string;
  startDate?: string;
}

const HiringDecisionPage: React.FC = () => {
  const theme = useTheme();
  const { currentUser } = useAuth();
  const { decisions, addDecision, updateDecision, getDecision } = useHiring();

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedMentee, setSelectedMentee] = useState<string | null>(null);
  const [expandedProgram, setExpandedProgram] = useState<string | false>(false);
  const [dialogData, setDialogData] = useState<DecisionDialogData>({
    menteeId: "",
    menteeName: "",
    decision: HiringDecision.Pending,
    reason: "",
    notes: "",
  });

  const openDialogForMentee = (id: string, name: string) => {
    const existing = getDecision(id);
    setSelectedMentee(id);
    setDialogData({
      menteeId: id,
      menteeName: name,
      decision: existing?.decision || HiringDecision.Pending,
      reason: existing?.reason || "",
      notes: existing?.notes || "",
      position: existing?.offerDetails?.position || "",
      salary: existing?.offerDetails?.salary || "",
      startDate: existing?.offerDetails?.startDate || "",
    });
    setOpenDialog(true);
  };

  const closeDialog = () => {
    setOpenDialog(false);
    setSelectedMentee(null);
  };

  const saveDecision = () => {
    if (!selectedMentee) return;
    const payload = {
      menteeId: selectedMentee,
      menteeName: dialogData.menteeName,
      decision: dialogData.decision,
      reason: dialogData.reason,
      notes: dialogData.notes,
      decisionMadeBy: currentUser?.name ?? "Unknown",
      decisionDate: new Date().toISOString().split("T")[0],
      offerDetails:
        dialogData.decision === HiringDecision.FullTimeOffer &&
        dialogData.position &&
        dialogData.startDate
          ? {
              position: dialogData.position,
              salary: dialogData.salary,
              startDate: dialogData.startDate,
            }
          : undefined,
    };

    getDecision(selectedMentee)
      ? updateDecision(selectedMentee, payload)
      : addDecision(payload);

    closeDialog();
  };

  const decisionMeta = {
    [HiringDecision.FullTimeOffer]: {
      color: theme.palette.success.main,
      label: "Full-Time Offer",
      icon: <CheckCircle size={18} />,
    },
    [HiringDecision.TalentPipeline]: {
      color: theme.palette.info.main,
      label: "Talent Pipeline",
      icon: <TrendingUp size={18} />,
    },
    [HiringDecision.DidNotMeet]: {
      color: theme.palette.error.main,
      label: "Did Not Meet",
      icon: <AlertCircle size={18} />,
    },
    [HiringDecision.Pending]: {
      color: theme.palette.text.secondary,
      label: "Pending",
      icon: <Clock size={18} />,
    },
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  // Get mentees for each program
  const getMenteesForProgram = (programId: string) => {
    return mockMentees.filter((mentee) => mentee.programId === programId);
  };

  // Handle accordion expansion
  const handleAccordionChange = (programId: string) => {
    setExpandedProgram(expandedProgram === programId ? false : programId);
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Hiring Decisions
        </Typography>
        <Typography color="text.secondary">
          Make data-driven hiring decisions based on mentee performance by
          program group
        </Typography>
      </Box>

      {/* Programs as Accordion Groups */}
      {mockMentorshipPrograms.map((program) => {
        const programMentees = getMenteesForProgram(program.id);

        return (
          <Accordion
            key={program.id}
            expanded={expandedProgram === program.id}
            onChange={() => handleAccordionChange(program.id)}
            sx={{
              mb: 2,
              borderRadius: 2,
              "&:before": { display: "none" },
              boxShadow: theme.shadows[1],
            }}
          >
            <AccordionSummary
              expandIcon={<ChevronDown />}
              sx={{
                backgroundColor: theme.palette.action.hover,
                borderRadius:
                  expandedProgram === program.id ? "8px 8px 0 0" : 2,
                "&:hover": {
                  backgroundColor: theme.palette.action.selected,
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  pr: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography variant="h6" fontWeight={600} color="primary">
                    {program.name}
                  </Typography>
                  <Chip
                    label={program.isActive ? "Active" : "Completed"}
                    color={program.isActive ? "success" : "default"}
                    size="small"
                  />
                </Box>
                <Chip
                  label={`${programMentees.length} mentee${programMentees.length !== 1 ? "s" : ""}`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Box>
            </AccordionSummary>

            <AccordionDetails
              sx={{
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? "rgba(255, 255, 255, 0.02)"
                    : "rgba(0, 0, 0, 0.02)",
                p: 3,
              }}
            >
              {programMentees.length === 0 ? (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ textAlign: "center", py: 2 }}
                >
                  No Mentees in this program group yet.
                </Typography>
              ) : (
                <Grid container spacing={2}>
                  {programMentees.map((mentee) => {
                    const decision = getDecision(mentee.id);
                    const portfolio = mockPerformancePortfolios[mentee.id];
                    const meta =
                      decisionMeta[
                        decision?.decision ?? HiringDecision.Pending
                      ];

                    return (
                      <Grid item xs={12} md={6} key={mentee.id}>
                        <MUICard
                          sx={{
                            height: "100%",
                            borderLeft: `4px solid ${meta.color}`,
                          }}
                        >
                          <CardContent>
                            {/* Mentee Header */}
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              mb={2}
                            >
                              <Box display="flex" gap={2}>
                                <Avatar
                                  sx={{
                                    bgcolor: theme.palette.primary.main,
                                    width: 48,
                                    height: 48,
                                  }}
                                >
                                  {getInitials(mentee.name)}
                                </Avatar>
                                <Box>
                                  <Typography fontWeight={700}>
                                    {mentee.name}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {mentee.department}
                                  </Typography>
                                </Box>
                              </Box>

                              {decision && (
                                <Chip
                                  icon={meta.icon}
                                  label={meta.label}
                                  size="small"
                                  sx={{
                                    bgcolor: meta.color,
                                    color: theme.palette.getContrastText(
                                      meta.color,
                                    ),
                                    fontWeight: 600,
                                  }}
                                />
                              )}
                            </Box>

                            {/* Hireability Score and Status */}
                            {portfolio && (
                              <Box
                                display="grid"
                                gridTemplateColumns="1fr 1fr"
                                gap={2}
                                mb={2}
                              >
                                <Box
                                  sx={{
                                    p: 1.5,
                                    backgroundColor: theme.palette.action.hover,
                                    borderRadius: 1,
                                    textAlign: "center",
                                  }}
                                >
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    Hireability Score
                                  </Typography>
                                  <Typography
                                    fontWeight={700}
                                    color="primary.main"
                                    variant="h5"
                                  >
                                    {portfolio.hirabilityScore}%
                                  </Typography>
                                </Box>
                                <Box
                                  sx={{
                                    p: 1.5,
                                    backgroundColor: theme.palette.action.hover,
                                    borderRadius: 1,
                                    textAlign: "center",
                                  }}
                                >
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    display="block"
                                  >
                                    Status
                                  </Typography>
                                  <Chip
                                    label={
                                      portfolio.conversionReady
                                        ? "Conversion Ready"
                                        : "In Progress"
                                    }
                                    color={
                                      portfolio.conversionReady
                                        ? "success"
                                        : "warning"
                                    }
                                    size="small"
                                    sx={{ mt: 0.5 }}
                                  />
                                </Box>
                              </Box>
                            )}

                            {/* Mentee Status */}
                            <Box sx={{ mb: 2 }}>
                              <Chip
                                label={`Status: ${mentee.status}`}
                                size="small"
                                variant="outlined"
                                color={
                                  mentee.status === "Hired"
                                    ? "success"
                                    : mentee.status === "Active"
                                      ? "primary"
                                      : "default"
                                }
                              />
                            </Box>

                            {/* No Decision Alert */}
                            {!decision && (
                              <Alert severity="info" sx={{ mb: 2 }}>
                                No hiring decision made yet
                              </Alert>
                            )}

                            {/* Decision Button */}
                            <Button
                              fullWidth
                              variant="contained"
                              onClick={() =>
                                openDialogForMentee(mentee.id, mentee.name)
                              }
                              sx={{
                                backgroundColor: theme.palette.primary.main,
                                "&:hover": {
                                  backgroundColor: theme.palette.primary.dark,
                                },
                              }}
                            >
                              {decision ? "Update Decision" : "Make Decision"}
                            </Button>
                          </CardContent>
                        </MUICard>
                      </Grid>
                    );
                  })}
                </Grid>
              )}
            </AccordionDetails>
          </Accordion>
        );
      })}

      {/* Decision Dialog */}
      <Dialog open={openDialog} onClose={closeDialog} maxWidth="sm" fullWidth>
        <DialogTitle
          fontWeight={700}
          sx={{ color: theme.palette.primary.main }}
        >
          Hiring Decision – {dialogData.menteeName}
        </DialogTitle>

        <DialogContent>
          <Typography variant="subtitle2" sx={{ mb: 2, mt: 1 }}>
            Select Decision:
          </Typography>
          <RadioGroup
            value={dialogData.decision}
            onChange={(e) =>
              setDialogData({
                ...dialogData,
                decision: e.target.value as HiringDecision,
              })
            }
          >
            {Object.values(HiringDecision).map((d) => (
              <FormControlLabel
                key={d}
                value={d}
                control={<Radio />}
                label={
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {decisionMeta[d].icon}
                    <Typography>{decisionMeta[d].label}</Typography>
                  </Box>
                }
              />
            ))}
          </RadioGroup>

          {/* Show offer details fields for Full-Time Offer */}
          {dialogData.decision === HiringDecision.FullTimeOffer && (
            <Box
              sx={{
                mt: 2,
                p: 2,
                backgroundColor: theme.palette.action.hover,
                borderRadius: 1,
              }}
            >
              <Typography variant="subtitle2" sx={{ mb: 2 }}>
                Offer Details:
              </Typography>
              <TextField
                fullWidth
                label="Position"
                value={dialogData.position}
                onChange={(e) =>
                  setDialogData({ ...dialogData, position: e.target.value })
                }
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Salary"
                value={dialogData.salary}
                onChange={(e) =>
                  setDialogData({ ...dialogData, salary: e.target.value })
                }
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={dialogData.startDate}
                onChange={(e) =>
                  setDialogData({ ...dialogData, startDate: e.target.value })
                }
              />
            </Box>
          )}

          <TextField
            fullWidth
            label="Decision Reason"
            value={dialogData.reason}
            onChange={(e) =>
              setDialogData({ ...dialogData, reason: e.target.value })
            }
            multiline
            rows={3}
            sx={{ mt: 2 }}
          />

          <TextField
            fullWidth
            label="Additional Notes"
            value={dialogData.notes}
            onChange={(e) =>
              setDialogData({ ...dialogData, notes: e.target.value })
            }
            multiline
            rows={2}
            sx={{ mt: 2 }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={closeDialog}>Cancel</Button>
          <Button
            variant="contained"
            onClick={saveDecision}
            sx={{
              backgroundColor: theme.palette.primary.main,
              "&:hover": {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            Save Decision
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HiringDecisionPage;
