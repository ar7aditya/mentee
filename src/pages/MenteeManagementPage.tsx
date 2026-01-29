import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  useTheme,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Chip,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
  SelectChangeEvent,
  Card as MUICard,
  CardContent,
} from "@mui/material";
import { Card } from "../components/Card";
import { mockMentees, mockMentorshipPrograms } from "../mocks";
import { School, PersonAdd, Group, CheckCircle } from "@mui/icons-material";
import { MentorshipProgram, Mentee } from "../types";

export const MenteeManagementPage: React.FC = () => {
  const theme = useTheme();

  // State management
  const [programs] = useState<MentorshipProgram[]>(mockMentorshipPrograms);
  const [mentees, setMentees] = useState<Mentee[]>(mockMentees);

  // Dialog states
  const [openAddMenteeDialog, setOpenAddMenteeDialog] = useState(false);

  // Form states
  const [selectedMentee, setSelectedMentee] = useState<string>("");
  const [selectedProgramForMentee, setSelectedProgramForMentee] =
    useState<string>("");

  // Metrics
  const activeMentees = mentees.filter((i) => i.status === "Active").length;
  const hiredMentees = mentees.filter((i) => i.status === "Hired").length;
  const totalPrograms = programs.length;
  const activePrograms = programs.filter((p) => p.isActive).length;

  const metrics = [
    {
      label: "Total Programs",
      value: totalPrograms,
      icon: <Group fontSize="large" sx={{ color: theme.palette.info.main }} />,
      color: theme.palette.info.main,
    },
    {
      label: "Active Programs",
      value: activePrograms,
      icon: (
        <Group fontSize="large" sx={{ color: theme.palette.warning.main }} />
      ),
      color: theme.palette.warning.main,
    },
  ];

  // Get mentees for a specific program
  const getMenteesForProgram = (programId: string) => {
    return mentees.filter((mentee) => mentee.programId === programId);
  };

  // Get unassigned mentees (hired but not in any program)
  const getUnassignedMentees = () => {
    return mentees.filter(
      (mentee) => mentee.status === "Hired" && !mentee.programId,
    );
  };

  // Handle adding mentee to program
  const handleAddMenteeToProgram = () => {
    if (!selectedMentee || !selectedProgramForMentee) return;

    setMentees((prev) =>
      prev.map((mentee) =>
        mentee.id === selectedMentee
          ? { ...mentee, programId: selectedProgramForMentee }
          : mentee,
      ),
    );

    setOpenAddMenteeDialog(false);
    setSelectedMentee("");
    setSelectedProgramForMentee("");
  };

  // Handle removing mentee from program
  const handleRemoveMenteeFromProgram = (menteeId: string) => {
    setMentees((prev) =>
      prev.map((mentee) =>
        mentee.id === menteeId ? { ...mentee, programId: undefined } : mentee,
      ),
    );
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4, mt: 3 }}>
        <Typography variant="h4" fontWeight={700} color="text.primary" mb={1}>
          Mentee Management
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage mentees and assign them to mentorship program groups
        </Typography>
      </Box>

      {/* Metrics Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card title="">
              <Box textAlign="center">
                {metric.icon}
                <Typography
                  variant="h3"
                  fontWeight={700}
                  sx={{ color: metric.color, my: 1 }}
                >
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {metric.label}
                </Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Unassigned Mentees Section */}
      {getUnassignedMentees().length > 0 && (
        <Card title="">
          <Box sx={{ mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h6" fontWeight={600} color="warning.main">
                Unassigned Hired Mentees ({getUnassignedMentees().length})
              </Typography>
              <Button
                variant="contained"
                startIcon={<PersonAdd />}
                onClick={() => setOpenAddMenteeDialog(true)}
                sx={{
                  backgroundColor: theme.palette.primary.main,
                  "&:hover": {
                    backgroundColor: theme.palette.primary.dark,
                  },
                }}
              >
                Assign to Program
              </Button>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              These hired mentees are not assigned to any program group yet.
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {getUnassignedMentees().map((mentee) => (
                <Chip
                  key={mentee.id}
                  avatar={
                    <Avatar sx={{ bgcolor: theme.palette.warning.main }}>
                      {getInitials(mentee.name)}
                    </Avatar>
                  }
                  label={`${mentee.name} (${mentee.department})`}
                  variant="outlined"
                  color="warning"
                  sx={{ borderStyle: "dashed" }}
                />
              ))}
            </Box>
          </Box>
        </Card>
      )}

      {/* Program Groups */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" fontWeight={600} mb={3}>
          Program Groups
        </Typography>
        <Grid container spacing={3}>
          {programs.map((program) => {
            const programMentees = getMenteesForProgram(program.id);
            const activeMenteesInProgram = programMentees.filter(
              (i) => i.status === "Active",
            ).length;
            const hiredMenteesInProgram = programMentees.filter(
              (i) => i.status === "Hired",
            ).length;

            return (
              <Grid item xs={12} md={6} key={program.id}>
                <MUICard
                  sx={{
                    height: "100%",
                    borderLeft: `4px solid ${
                      program.isActive
                        ? theme.palette.success.main
                        : theme.palette.grey[500]
                    }`,
                  }}
                >
                  <CardContent>
                    {/* Program Header */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        mb: 2,
                      }}
                    >
                      <Box>
                        <Typography
                          variant="h6"
                          fontWeight={600}
                          color="primary"
                        >
                          {program.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {program.description}
                        </Typography>
                      </Box>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Chip
                          label={program.isActive ? "Active" : "Completed"}
                          color={program.isActive ? "success" : "default"}
                          size="small"
                        />
                        <Tooltip title="Add mentee to this group">
                          <IconButton
                            size="small"
                            onClick={() => {
                              setSelectedProgramForMentee(program.id);
                              setOpenAddMenteeDialog(true);
                            }}
                            sx={{ color: theme.palette.primary.main }}
                          >
                            <PersonAdd fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>

                    {/* Program Dates */}
                    <Box
                      sx={{
                        display: "flex",
                        gap: 3,
                        mb: 2,
                        flexWrap: "wrap",
                      }}
                    >
                      <Typography variant="caption" color="text.secondary">
                        Start:{" "}
                        {new Date(program.startDate).toLocaleDateString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        End: {new Date(program.endDate).toLocaleDateString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Year: {program.year}
                      </Typography>
                    </Box>

                    {/* Mentee Metrics for Program */}
                    <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                      <Chip
                        icon={<School fontSize="small" color="primary" />}
                        label={`Active Mentees: ${activeMenteesInProgram}`}
                        color="primary"
                        variant="outlined"
                      />
                      <Chip
                        icon={
                          <CheckCircle
                            fontSize="small"
                            sx={{ color: theme.palette.success.main }}
                          />
                        }
                        label={`Hired Mentees: ${hiredMenteesInProgram}`}
                        color="success"
                        variant="outlined"
                      />
                    </Box>

                    {/* Mentees List */}
                    {programMentees.length > 0 ? (
                      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                        {programMentees.map((mentee) => (
                          <Chip
                            key={mentee.id}
                            avatar={
                              <Avatar
                                sx={{ bgcolor: theme.palette.primary.main }}
                              >
                                {getInitials(mentee.name)}
                              </Avatar>
                            }
                            label={mentee.name}
                            size="small"
                            variant="outlined"
                            onDelete={() =>
                              handleRemoveMenteeFromProgram(mentee.id)
                            }
                            sx={{
                              borderColor: theme.palette.primary.main,
                              color: theme.palette.text.primary,
                            }}
                          />
                        ))}
                      </Box>
                    ) : (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          textAlign: "center",
                          py: 2,
                          fontStyle: "italic",
                        }}
                      >
                        No mentees assigned to this group yet
                      </Typography>
                    )}
                  </CardContent>
                </MUICard>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* Add Mentee to Program Dialog */}
      <Dialog
        open={openAddMenteeDialog}
        onClose={() => {
          setOpenAddMenteeDialog(false);
          setSelectedMentee("");
          setSelectedProgramForMentee("");
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle
          sx={{ color: theme.palette.primary.main, fontWeight: 600 }}
        >
          Add Mentee to Program Group
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Select Program</InputLabel>
              <Select
                value={selectedProgramForMentee}
                label="Select Program"
                onChange={(e: SelectChangeEvent) =>
                  setSelectedProgramForMentee(e.target.value)
                }
              >
                {programs
                  .filter((p) => p.isActive)
                  .map((program) => (
                    <MenuItem key={program.id} value={program.id}>
                      {program.name} ({getMenteesForProgram(program.id).length}{" "}
                      mentees)
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Select Mentee</InputLabel>
              <Select
                value={selectedMentee}
                label="Select Mentee"
                onChange={(e: SelectChangeEvent) =>
                  setSelectedMentee(e.target.value)
                }
              >
                {mentees
                  .filter(
                    (i) =>
                      i.status === "Hired" &&
                      (!i.programId ||
                        i.programId !== selectedProgramForMentee),
                  )
                  .map((mentee) => (
                    <MenuItem key={mentee.id} value={mentee.id}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Avatar
                          sx={{
                            width: 24,
                            height: 24,
                            fontSize: "0.75rem",
                            bgcolor: theme.palette.primary.main,
                          }}
                        >
                          {getInitials(mentee.name)}
                        </Avatar>
                        {mentee.name} - {mentee.department}
                      </Box>
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpenAddMenteeDialog(false);
              setSelectedMentee("");
              setSelectedProgramForMentee("");
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleAddMenteeToProgram}
            disabled={!selectedMentee || !selectedProgramForMentee}
            sx={{
              backgroundColor: theme.palette.primary.main,
              "&:hover": {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            Add to Program
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MenteeManagementPage;
