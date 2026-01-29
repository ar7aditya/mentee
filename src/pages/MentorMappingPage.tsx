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
  SelectChangeEvent,
  Card as MUICard,
  CardContent,
  Alert,
} from "@mui/material";
import { Card } from "../components/Card";
import {
  mockMentees,
  mockMentors,
  mockMentorshipPrograms,
  mockMentorMappings,
} from "../mocks";
import {
  People,
  Link as LinkIcon,
  CheckCircle,
  Warning,
} from "@mui/icons-material";
import { useNotifications } from "../context/NotificationContext";
import {
  NotificationType,
  MentorshipProgram,
  MentorMapping,
  Mentee,
} from "../types";

export const MentorMappingPage: React.FC = () => {
  const theme = useTheme();
  const { addNotification } = useNotifications();

  // State management
  const [programs] = useState<MentorshipProgram[]>(mockMentorshipPrograms);
  const [mappings, setMappings] = useState<MentorMapping[]>(mockMentorMappings);
  const [mentees, setMentees] = useState<Mentee[]>(mockMentees);

  // Dialog states
  const [openMappingDialog, setOpenMappingDialog] = useState(false);

  // Form states
  const [selectedProgram, setSelectedProgram] = useState<string>("");
  const [selectedMentor, setSelectedMentor] = useState<string>("");
  const [selectedMentee, setSelectedMentee] = useState<string>("");

  // Metrics
  const totalMappings = mappings.length;
  const totalMentors = mockMentors.length;
  const mentorsWithMentees = new Set(mappings.map((m) => m.mentorId)).size;
  const unmappedHiredMentees = mentees.filter(
    (i) =>
      i.status === "Hired" &&
      i.programId &&
      !mappings.some((m) => m.menteeId === i.id),
  ).length;

  const metrics = [
    {
      label: "Total Mappings",
      value: totalMappings,
      icon: <LinkIcon fontSize="large" color="primary" />,
      color: theme.palette.primary.main,
    },
    {
      label: "Total Mentors",
      value: totalMentors,
      icon: <People fontSize="large" sx={{ color: theme.palette.info.main }} />,
      color: theme.palette.info.main,
    },
    {
      label: "Active Mentors",
      value: mentorsWithMentees,
      icon: (
        <CheckCircle
          fontSize="large"
          sx={{ color: theme.palette.success.main }}
        />
      ),
      color: theme.palette.success.main,
    },
    {
      label: "Unmapped Mentees",
      value: unmappedHiredMentees,
      icon: (
        <Warning fontSize="large" sx={{ color: theme.palette.warning.main }} />
      ),
      color: theme.palette.warning.main,
    },
  ];

  // Get mappings for a specific program
  const getMappingsForProgram = (programId: string) => {
    return mappings.filter((m) => m.programId === programId);
  };

  // Get unmapped hired mentees for a program
  const getUnmappedMenteesForProgram = (programId: string) => {
    const programMappings = getMappingsForProgram(programId);
    const mappedMenteeIds = programMappings.map((m) => m.menteeId);
    return mentees.filter(
      (mentee) =>
        mentee.programId === programId &&
        mentee.status === "Hired" &&
        !mappedMenteeIds.includes(mentee.id),
    );
  };

  // Handle mentor mapping
  const handleCreateMapping = () => {
    if (!selectedProgram || !selectedMentor || !selectedMentee) return;

    const mentee = mentees.find((i) => i.id === selectedMentee);
    const mentor = mockMentors.find((m) => m.id === selectedMentor);

    if (!mentee || !mentor) return;

    const newMapping: MentorMapping = {
      id: `mapping${mappings.length + 1}`,
      programId: selectedProgram,
      mentorId: selectedMentor,
      menteeId: selectedMentee,
      assignedAt: new Date().toISOString(),
      assignedBy: "admin1",
    };

    setMappings([...mappings, newMapping]);

    // Update mentee's mentorId
    setMentees((prev) =>
      prev.map((i) =>
        i.id === selectedMentee ? { ...i, mentorId: selectedMentor } : i,
      ),
    );

    // Send notification to mentee
    addNotification({
      userId: selectedMentee,
      type: NotificationType.MentorAssigned,
      title: "🎉 Mentor Assigned!",
      message: `You have been assigned to ${mentor.name} as your mentor.`,
      read: false,
      createdAt: new Date().toISOString(),
      actionUrl: "/dashboard",
    });

    // Send notification to mentor
    addNotification({
      userId: selectedMentor,
      type: NotificationType.MenteeAssigned,
      title: "👥 New Mentee Assigned!",
      message: `${mentee.name} has been assigned to you as a mentee.`,
      read: false,
      createdAt: new Date().toISOString(),
      actionUrl: "/dashboard",
    });

    setOpenMappingDialog(false);
    setSelectedProgram("");
    setSelectedMentor("");
    setSelectedMentee("");
  };

  // Handle removing a mapping
  const handleRemoveMapping = (mappingId: string) => {
    const mapping = mappings.find((m) => m.id === mappingId);
    if (mapping) {
      setMappings((prev) => prev.filter((m) => m.id !== mappingId));
      setMentees((prev) =>
        prev.map(
          (i): Mentee =>
            i.id === mapping.menteeId ? { ...i, mentorId: undefined } : i,
        ),
      );
    }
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
          Mentor Mapping
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Create and manage mentor-mentee relationships within Mentorship
          programs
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

      {/* Create Mapping Button */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<LinkIcon />}
          onClick={() => setOpenMappingDialog(true)}
          sx={{
            backgroundColor: theme.palette.primary.main,
            "&:hover": {
              backgroundColor: theme.palette.primary.dark,
            },
          }}
        >
          Create New Mapping
        </Button>
      </Box>

      {/* Mappings by Program */}
      {programs
        .filter((p) => p.isActive)
        .map((program) => {
          const programMappings = getMappingsForProgram(program.id);
          const unmappedMentees = getUnmappedMenteesForProgram(program.id);

          return (
            <MUICard key={program.id} sx={{ mb: 3 }}>
              <CardContent>
                {/* Program Header */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                    pb: 2,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight={600} color="primary">
                      {program.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {program.description}
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Chip
                      label={`${programMappings.length} Mapping${programMappings.length !== 1 ? "s" : ""}`}
                      color="primary"
                      variant="outlined"
                      size="small"
                    />
                    {unmappedMentees.length > 0 && (
                      <Chip
                        label={`${unmappedMentees.length} Unmapped`}
                        color="warning"
                        variant="outlined"
                        size="small"
                      />
                    )}
                  </Box>
                </Box>

                {/* Mentor-Mentee Mappings */}
                {programMappings.length > 0 ? (
                  <Grid container spacing={2}>
                    {mockMentors.map((mentor) => {
                      const mentorMappings = mappings.filter(
                        (m) =>
                          m.programId === program.id &&
                          m.mentorId === mentor.id,
                      );
                      const assignedMentees = mentorMappings
                        .map((m) => ({
                          mentee: mentees.find((i) => i.id === m.menteeId),
                          mappingId: m.id,
                        }))
                        .filter((item) => item.mentee) as {
                        mentee: Mentee;
                        mappingId: string;
                      }[];

                      if (assignedMentees.length === 0) return null;

                      return (
                        <Grid item xs={12} md={6} key={mentor.id}>
                          <Box
                            sx={{
                              p: 2,
                              backgroundColor: theme.palette.action.hover,
                              borderRadius: 2,
                              borderLeft: `4px solid ${theme.palette.primary.main}`,
                            }}
                          >
                            {/* Mentor Info */}
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                                mb: 2,
                              }}
                            >
                              <Avatar
                                sx={{
                                  bgcolor: theme.palette.primary.main,
                                  width: 48,
                                  height: 48,
                                }}
                              >
                                {getInitials(mentor.name)}
                              </Avatar>
                              <Box>
                                <Typography
                                  variant="body1"
                                  fontWeight={600}
                                  color="primary"
                                >
                                  {mentor.name}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {mentor.specialization}
                                </Typography>
                              </Box>
                            </Box>

                            {/* Assigned Mentees */}
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ display: "block", mb: 1 }}
                            >
                              Assigned Mentees ({assignedMentees.length}):
                            </Typography>

                            <Box
                              sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}
                            >
                              {assignedMentees.map(({ mentee, mappingId }) => (
                                <Chip
                                  key={mentee.id}
                                  avatar={
                                    <Avatar
                                      sx={{
                                        bgcolor:
                                          theme.palette.mode === "dark"
                                            ? "rgba(250, 204, 21, 0.3)"
                                            : "rgba(250, 204, 21, 0.5)",
                                      }}
                                    >
                                      {getInitials(mentee.name)}
                                    </Avatar>
                                  }
                                  label={mentee.name}
                                  variant="outlined"
                                  size="small"
                                  onDelete={() =>
                                    handleRemoveMapping(mappingId)
                                  }
                                  sx={{
                                    borderColor: theme.palette.primary.main,
                                    color: theme.palette.text.primary,
                                  }}
                                />
                              ))}
                            </Box>
                          </Box>
                        </Grid>
                      );
                    })}
                  </Grid>
                ) : (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ textAlign: "center", py: 3 }}
                  >
                    No mentor-mentee mappings created for this program yet.
                  </Typography>
                )}

                {/* Unmapped Mentees Warning */}
                {unmappedMentees.length > 0 && (
                  <Alert
                    severity="warning"
                    sx={{ mt: 3 }}
                    action={
                      <Button
                        color="warning"
                        size="small"
                        onClick={() => {
                          setSelectedProgram(program.id);
                          setOpenMappingDialog(true);
                        }}
                      >
                        Assign Now
                      </Button>
                    }
                  >
                    <Typography variant="body2" fontWeight={500}>
                      {unmappedMentees.length} hired mentee
                      {unmappedMentees.length !== 1 ? "s" : ""} in this program{" "}
                      {unmappedMentees.length !== 1 ? "are" : "is"} not assigned
                      to a mentor:
                    </Typography>
                    <Box
                      sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}
                    >
                      {unmappedMentees.map((mentee) => (
                        <Chip
                          key={mentee.id}
                          label={mentee.name}
                          size="small"
                          variant="outlined"
                          color="warning"
                        />
                      ))}
                    </Box>
                  </Alert>
                )}
              </CardContent>
            </MUICard>
          );
        })}

      {/* Create Mapping Dialog */}
      <Dialog
        open={openMappingDialog}
        onClose={() => {
          setOpenMappingDialog(false);
          setSelectedProgram("");
          setSelectedMentor("");
          setSelectedMentee("");
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle
          sx={{ color: theme.palette.primary.main, fontWeight: 600 }}
        >
          Create Mentor-Mentee Mapping
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Select Program</InputLabel>
              <Select
                value={selectedProgram}
                label="Select Program"
                onChange={(e: SelectChangeEvent) => {
                  setSelectedProgram(e.target.value);
                  setSelectedMentee("");
                }}
              >
                {programs
                  .filter((p) => p.isActive)
                  .map((program) => (
                    <MenuItem key={program.id} value={program.id}>
                      {program.name}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Select Mentor</InputLabel>
              <Select
                value={selectedMentor}
                label="Select Mentor"
                onChange={(e: SelectChangeEvent) =>
                  setSelectedMentor(e.target.value)
                }
              >
                {mockMentors.map((mentor) => (
                  <MenuItem key={mentor.id} value={mentor.id}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar
                        sx={{
                          width: 24,
                          height: 24,
                          fontSize: "0.75rem",
                          bgcolor: theme.palette.primary.main,
                        }}
                      >
                        {getInitials(mentor.name)}
                      </Avatar>
                      {mentor.name} - {mentor.specialization}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Select Mentee (Hired & In Program)</InputLabel>
              <Select
                value={selectedMentee}
                label="Select Mentee (Hired & In Program)"
                onChange={(e: SelectChangeEvent) =>
                  setSelectedMentee(e.target.value)
                }
                disabled={!selectedProgram}
              >
                {getUnmappedMenteesForProgram(selectedProgram).map((mentee) => (
                  <MenuItem key={mentee.id} value={mentee.id}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar
                        sx={{
                          width: 24,
                          height: 24,
                          fontSize: "0.75rem",
                          bgcolor: theme.palette.warning.main,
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

            {selectedProgram &&
              getUnmappedMenteesForProgram(selectedProgram).length === 0 && (
                <Alert severity="info">
                  All hired mentees in this program have been assigned to
                  mentors.
                </Alert>
              )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpenMappingDialog(false);
              setSelectedProgram("");
              setSelectedMentor("");
              setSelectedMentee("");
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleCreateMapping}
            disabled={!selectedProgram || !selectedMentor || !selectedMentee}
            sx={{
              backgroundColor: theme.palette.primary.main,
              "&:hover": {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            Create Mapping
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MentorMappingPage;
