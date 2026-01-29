import {
  User,
  Mentor,
  Mentee,
  Task,
  TaskStatus,
  Feedback,
  FeedbackType,
  Milestone,
  LearningJourney,
  UserRole,
  MenteeStatus,
  Notification,
  NotificationType,
  Badge,
  BadgeType,
  LeaderboardEntry,
  EngagementHeatmap,
  ProjectArtifact,
  PerformancePortfolio,
  PredictiveRisk,
  TaskPriority,
  EngagementMetric,
  ProfessionalismScore,
  MentorshipProgram,
  MentorMapping,
} from "../types/index";

// ============================================
// MENTORSHIP PROGRAMS MOCK DATA
// ============================================
export const mockMentorshipPrograms: MentorshipProgram[] = [
  {
    id: "program1",
    name: "Summer Mentorship 2026 - Batch 1",
    year: 2026,
    description: "First batch of summer mentorship program for 2026",
    startDate: "2026-01-15",
    endDate: "2026-04-15",
    isActive: true,
    createdAt: "2025-12-01",
  },
  {
    id: "program2",
    name: "Summer Mentorship 2026 - Batch 2",
    year: 2026,
    description: "Second batch of summer mentorship program for 2026",
    startDate: "2026-05-01",
    endDate: "2026-08-01",
    isActive: true,
    createdAt: "2025-12-15",
  },
  {
    id: "program3",
    name: "Winter Mentorship 2025",
    year: 2025,
    description: "Winter mentorship program for 2025",
    startDate: "2025-09-01",
    endDate: "2025-12-01",
    isActive: false,
    createdAt: "2025-07-01",
  },
];

// ============================================
// MENTOR MAPPINGS MOCK DATA
// ============================================
export const mockMentorMappings: MentorMapping[] = [
  {
    id: "mapping1",
    programId: "program1",
    mentorId: "mentor1",
    menteeId: "mentee1",
    assignedAt: "2026-01-15",
    assignedBy: "admin1",
  },
  {
    id: "mapping2",
    programId: "program1",
    mentorId: "mentor1",
    menteeId: "mentee2",
    assignedAt: "2026-01-15",
    assignedBy: "admin1",
  },
  {
    id: "mapping3",
    programId: "program1",
    mentorId: "mentor2",
    menteeId: "mentee3",
    assignedAt: "2026-01-16",
    assignedBy: "admin1",
  },
  {
    id: "mapping4",
    programId: "program2",
    mentorId: "mentor2",
    menteeId: "mentee4",
    assignedAt: "2026-01-20",
    assignedBy: "admin1",
  },
];

// Mock Users
export const mockUsers: Record<string, User> = {
  superadmin1: {
    id: "superadmin1",
    name: "Super Admin",
    email: "superadmin@company.com",
    role: UserRole.SuperAdmin,
    avatar: "SA",
    department: "IT",
    joinedAt: "2022-01-01",
  },
  admin1: {
    id: "admin1",
    name: "Alex Johnson",
    email: "alex@company.com",
    role: UserRole.Admin,
    avatar: "A",
    department: "HR",
    joinedAt: "2023-01-01",
  },
  mentor1: {
    id: "mentor1",
    name: "Sarah Smith",
    email: "sarah@company.com",
    role: UserRole.Mentor,
    avatar: "S",
    department: "Engineering",
    joinedAt: "2023-02-15",
  },
  mentor2: {
    id: "mentor2",
    name: "Mike Chen",
    email: "mike@company.com",
    role: UserRole.Mentor,
    avatar: "M",
    department: "Product",
    joinedAt: "2023-03-10",
  },
  mentee1: {
    id: "mentee1",
    name: "Emma Wilson",
    email: "emma@company.com",
    role: UserRole.Mentee,
    avatar: "E",
    department: "Engineering",
    joinedAt: "2024-01-15",
  },
  mentee2: {
    id: "mentee2",
    name: "James Brown",
    email: "james@company.com",
    role: UserRole.Mentee,
    avatar: "J",
    department: "Engineering",
    joinedAt: "2024-01-20",
  },
  mentee3: {
    id: "mentee3",
    name: "Lisa Davis",
    email: "lisa@company.com",
    role: UserRole.Mentee,
    avatar: "L",
    department: "Product",
    joinedAt: "2024-01-22",
  },
  mentee4: {
    id: "mentee4",
    name: "Robert Taylor",
    email: "robert@company.com",
    role: UserRole.Mentee,
    avatar: "R",
    department: "Engineering",
    joinedAt: "2024-01-25",
  },
};

// Mock Mentors
export const mockMentors: Mentor[] = [
  {
    id: "mentor1",
    name: "Sarah Smith",
    email: "sarah@company.com",
    role: UserRole.Mentor,
    avatar: "S",
    department: "Engineering",
    joinedAt: "2023-02-15",
    specialization: "Full Stack Development",
    yearsOfExperience: 8,
    assignedMentees: ["mentee1", "mentee2"],
  },
  {
    id: "mentor2",
    name: "Mike Chen",
    email: "mike@company.com",
    role: UserRole.Mentor,
    avatar: "M",
    department: "Product",
    joinedAt: "2023-03-10",
    specialization: "Product Management",
    yearsOfExperience: 10,
    assignedMentees: ["mentee3", "mentee4"],
  },
];

// Mock Mentees
export const mockMentees: Mentee[] = [
  {
    id: "mentee1",
    name: "Emma Wilson",
    email: "emma@company.com",
    role: UserRole.Mentee,
    avatar: "E",
    department: "Engineering",
    joinedAt: "2024-01-15",
    mentorId: "mentor1",
    joinDate: "2024-01-15",
    status: MenteeStatus.Hired,
    programId: "program1",
  },
  {
    id: "mentee2",
    name: "James Brown",
    email: "james@company.com",
    role: UserRole.Mentee,
    avatar: "J",
    department: "Engineering",
    joinedAt: "2024-01-20",
    mentorId: "mentor1",
    joinDate: "2024-02-01",
    status: MenteeStatus.Hired,
    programId: "program1",
  },
  {
    id: "mentee3",
    name: "Lisa Davis",
    email: "lisa@company.com",
    role: UserRole.Mentee,
    avatar: "L",
    department: "Product",
    joinedAt: "2024-01-22",
    mentorId: "mentor2",
    joinDate: "2024-01-20",
    status: MenteeStatus.Hired,
    programId: "program1",
  },
  {
    id: "mentee4",
    name: "Robert Taylor",
    email: "robert@company.com",
    role: UserRole.Mentee,
    avatar: "R",
    department: "Engineering",
    joinedAt: "2024-01-25",
    mentorId: "mentor2",
    joinDate: "2024-02-05",
    status: MenteeStatus.Hired,
    programId: "program2",
  },
];

// Mock Tasks
export const mockTasks: Task[] = [
  {
    id: "task1",
    title: "Learn React Fundamentals",
    description: "Complete React basics course and build a simple component",
    status: TaskStatus.Completed,
    priority: TaskPriority.High,
    dueDate: "2024-01-30",
    progress: 100,
    assignedTo: "mentee1",
    createdBy: "mentor1",
    createdAt: "2024-01-15",
  },
  {
    id: "task2",
    title: "Database Schema Design",
    description: "Design schema for user management system",
    status: TaskStatus.InProgress,
    priority: TaskPriority.High,
    dueDate: "2024-02-15",
    progress: 65,
    assignedTo: "mentee1",
    createdBy: "mentor1",
    createdAt: "2024-01-18",
  },
  {
    id: "task3",
    title: "API Integration",
    description: "Integrate REST API endpoints with frontend",
    status: TaskStatus.Pending,
    priority: TaskPriority.Medium,
    dueDate: "2024-02-28",
    progress: 0,
    assignedTo: "mentee1",
    createdBy: "mentor1",
    createdAt: "2024-01-20",
  },
  {
    id: "task4",
    title: "UI/UX Fundamentals",
    description: "Learn design principles and create mockups",
    status: TaskStatus.Completed,
    priority: TaskPriority.Medium,
    dueDate: "2024-02-10",
    progress: 100,
    assignedTo: "mentee2",
    createdBy: "mentor1",
    createdAt: "2024-01-20",
  },
  {
    id: "task5",
    title: "Market Research",
    description: "Conduct user research for feature validation",
    status: TaskStatus.InProgress,
    priority: TaskPriority.High,
    dueDate: "2024-02-20",
    progress: 45,
    assignedTo: "mentee3",
    createdBy: "mentor2",
    createdAt: "2024-01-22",
  },
  {
    id: "task6",
    title: "Product Strategy Document",
    description: "Write product strategy and roadmap",
    status: TaskStatus.Pending,
    priority: TaskPriority.High,
    dueDate: "2024-03-05",
    progress: 0,
    assignedTo: "mentee3",
    createdBy: "mentor2",
    createdAt: "2024-01-25",
  },
];

// Mock Milestones
export const mockMilestones: Milestone[] = [
  {
    id: "milestone1",
    name: "First Week - Onboarding",
    date: "2024-01-22",
    status: TaskStatus.Completed,
    description: "Complete onboarding process and team introduction",
  },
  {
    id: "milestone2",
    name: "First Month - Core Skills",
    date: "2024-02-15",
    status: TaskStatus.InProgress,
    description: "Master core technical skills and tools",
  },
  {
    id: "milestone3",
    name: "Two Months - Project Ownership",
    date: "2024-03-15",
    status: TaskStatus.Pending,
    description: "Take ownership of small project or feature",
  },
  {
    id: "milestone4",
    name: "Three Months - Full Integration",
    date: "2024-04-15",
    status: TaskStatus.Pending,
    description: "Fully integrated team member, independent contributor",
  },
];

// Mock Learning Journeys
export const mockLearningJourneys: LearningJourney[] = [
  {
    id: "lj1",
    menteeId: "mentee1",
    tasks: mockTasks.filter((t) => t.assignedTo === "mentee1"),
    milestones: mockMilestones,
    progress30Days: 75,
    progress60Days: 50,
    progress90Days: 25,
    startDate: "2024-01-15",
    version: 1,
  },
  {
    id: "lj2",
    menteeId: "mentee2",
    tasks: mockTasks.filter((t) => t.assignedTo === "mentee2"),
    milestones: mockMilestones,
    progress30Days: 85,
    progress60Days: 60,
    progress90Days: 30,
    startDate: "2024-02-01",
    version: 1,
  },
  {
    id: "lj3",
    menteeId: "mentee3",
    tasks: mockTasks.filter((t) => t.assignedTo === "mentee3"),
    milestones: mockMilestones,
    progress30Days: 70,
    progress60Days: 45,
    progress90Days: 20,
    startDate: "2024-01-20",
    version: 1,
  },
];

// Mock Feedback
export const mockFeedback: Feedback[] = [
  {
    id: "feedback1",
    mentorId: "mentor1",
    menteeId: "mentee1",
    type: FeedbackType.Technical,
    title: "React Component Design",
    content:
      "Great work on creating reusable components. Consider adding more error handling.",
    rating: 4,
    createdAt: "2024-02-10",
    updatedAt: "2024-02-10",
  },
  {
    id: "feedback2",
    mentorId: "mentor1",
    menteeId: "mentee1",
    type: FeedbackType.Behavioral,
    title: "Communication Skills",
    content:
      "Excellent communication in team meetings. Keep up the great work!",
    rating: 5,
    createdAt: "2024-02-15",
    updatedAt: "2024-02-15",
  },
  {
    id: "feedback3",
    mentorId: "mentor1",
    menteeId: "mentee2",
    type: FeedbackType.Performance,
    title: "Task Completion",
    content:
      "Good progress on assigned tasks. Try to meet deadlines consistently.",
    rating: 3,
    createdAt: "2024-02-12",
    updatedAt: "2024-02-12",
  },
  {
    id: "feedback4",
    mentorId: "mentor2",
    menteeId: "mentee3",
    type: FeedbackType.Technical,
    title: "Market Research Skills",
    content:
      "Thorough research methodology. Present findings more concisely next time.",
    rating: 4,
    createdAt: "2024-02-14",
    updatedAt: "2024-02-14",
  },
];

// ============================================
// NOTIFICATIONS MOCK DATA
// ============================================
export const mockNotifications: Notification[] = [
  {
    id: "notif1",
    userId: "mentee1",
    type: NotificationType.TaskDue,
    title: "Task Due Tomorrow",
    message: 'Your task "API Integration" is due tomorrow',
    relatedId: "task1",
    read: false,
    createdAt: "2024-02-20T10:00:00Z",
    actionUrl: "/learning-journey",
  },
  {
    id: "notif2",
    userId: "mentee1",
    type: NotificationType.FeedbackPending,
    title: "Pending Feedback",
    message: "Sarah Smith has pending feedback for your recent work",
    relatedId: "mentor1",
    read: false,
    createdAt: "2024-02-20T11:30:00Z",
    actionUrl: "/feedback",
  },
  {
    id: "notif3",
    userId: "mentee1",
    type: NotificationType.BadgeEarned,
    title: "🏆 Badge Earned!",
    message: 'You earned the "Task Master" badge for completing 10 tasks!',
    read: true,
    createdAt: "2024-02-19T14:00:00Z",
  },
  {
    id: "notif4",
    userId: "mentee1",
    type: NotificationType.MilestoneReminder,
    title: "Milestone Reminder",
    message: "Onboarding milestone is due in 3 days",
    read: true,
    createdAt: "2024-02-18T09:00:00Z",
    actionUrl: "/learning-journey",
  },
  {
    id: "notif5",
    userId: "mentee2",
    type: NotificationType.TaskOverdue,
    title: "Task Overdue!",
    message: 'Your task "Database Schema Design" is now overdue',
    relatedId: "task3",
    read: false,
    createdAt: "2024-02-20T16:45:00Z",
    actionUrl: "/learning-journey",
  },
];

// ============================================
// GAMIFICATION MOCK DATA
// ============================================
export const mockBadges: Badge[] = [
  {
    id: "badge1",
    type: BadgeType.EarlyBird,
    name: "Early Bird",
    description: "Completed first task on day 1",
    icon: "🌅",
    earnedAt: "2024-01-15",
    rarity: "common",
  },
  {
    id: "badge2",
    type: BadgeType.TaskMaster,
    name: "Task Master",
    description: "Completed 10 tasks on time",
    icon: "✅",
    earnedAt: "2024-02-10",
    rarity: "rare",
  },
  {
    id: "badge3",
    type: BadgeType.ConsistencyKing,
    name: "Consistency King",
    description: "Maintained a 30-day streak",
    icon: "🔥",
    earnedAt: "2024-02-15",
    rarity: "rare",
  },
  {
    id: "badge4",
    type: BadgeType.FeedbackChampion,
    name: "Feedback Champion",
    description: "Received 5-star feedback 5 times",
    icon: "⭐",
    earnedAt: "2024-02-18",
    rarity: "epic",
  },
  {
    id: "badge5",
    type: BadgeType.TopPerformer,
    name: "Top Performer",
    description: "Ranked in top 10% of cohort",
    icon: "🏆",
    earnedAt: "2024-02-20",
    rarity: "legendary",
  },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    userId: "mentee1",
    name: "Emma Wilson",
    avatar: "E",
    score: 8750,
    rank: 1,
    badges: mockBadges.slice(0, 4),
    completedTasks: 18,
    streakDays: 32,
  },
  {
    userId: "mentee4",
    name: "Alex Rodriguez",
    avatar: "A",
    score: 8420,
    rank: 2,
    badges: mockBadges.slice(0, 3),
    completedTasks: 16,
    streakDays: 28,
  },
  {
    userId: "mentee2",
    name: "James Brown",
    avatar: "J",
    score: 7650,
    rank: 3,
    badges: mockBadges.slice(0, 2),
    completedTasks: 14,
    streakDays: 21,
  },
  {
    userId: "mentee3",
    name: "Lisa Davis",
    avatar: "L",
    score: 7280,
    rank: 4,
    badges: [mockBadges[0]],
    completedTasks: 12,
    streakDays: 18,
  },
];

// ============================================
// TALENT DISCOVERY MOCK DATA
// ============================================
export const mockArtifacts: ProjectArtifact[] = [
  {
    id: "artifact1",
    title: "E-Commerce Platform Frontend",
    description:
      "Built a full-stack e-commerce platform with React and Node.js",
    fileUrl: "https://github.com/emma-wilson/ecommerce",
    type: "code",
    uploadedAt: "2024-02-10",
    rating: 5,
  },
  {
    id: "artifact2",
    title: "Product Design Presentation",
    description: "Designed and presented new user onboarding flow",
    fileUrl: "https://figma.com/designs/onboarding",
    type: "presentation",
    uploadedAt: "2024-02-12",
    rating: 4,
  },
  {
    id: "artifact3",
    title: "Database Schema Optimization",
    description:
      "Optimized legacy database queries, 40% performance improvement",
    fileUrl: "https://github.com/emma-wilson/db-optimization",
    type: "code",
    uploadedAt: "2024-02-15",
    rating: 5,
  },
];

export const mockPerformancePortfolios: Record<string, PerformancePortfolio> = {
  mentee1: {
    menteeId: "mentee1",
    artifacts: mockArtifacts,
    skillsGrowth: [
      {
        skillId: "react",
        skillName: "React",
        endorsementCount: 8,
        proficiency: "Advanced",
      },
      {
        skillId: "ts",
        skillName: "TypeScript",
        endorsementCount: 6,
        proficiency: "Advanced",
      },
      {
        skillId: "design",
        skillName: "UI/UX Design",
        endorsementCount: 5,
        proficiency: "Intermediate",
      },
    ],
    hirabilityScore: 92,
    conversionReady: true,
    outcomes: [
      { name: "Code Quality", value: "A+", target: "A+", trend: "up" },
      { name: "Delivery Speed", value: "95%", target: "90%", trend: "up" },
      { name: "Feedback Rating", value: 4.8, target: 4.0, trend: "stable" },
      { name: "Attendance", value: "100%", target: "95%", trend: "up" },
    ],
  },
  mentee2: {
    menteeId: "mentee2",
    artifacts: mockArtifacts.slice(0, 2),
    skillsGrowth: [
      {
        skillId: "api",
        skillName: "REST APIs",
        endorsementCount: 5,
        proficiency: "Intermediate",
      },
      {
        skillId: "db",
        skillName: "Database Design",
        endorsementCount: 4,
        proficiency: "Intermediate",
      },
    ],
    hirabilityScore: 78,
    conversionReady: false,
    outcomes: [
      { name: "Code Quality", value: "B+", target: "A", trend: "up" },
      { name: "Delivery Speed", value: "85%", target: "90%", trend: "up" },
      { name: "Feedback Rating", value: 3.8, target: 4.0, trend: "up" },
    ],
  },
};

// ============================================
// ENGAGEMENT & ANALYTICS MOCK DATA
// ============================================
export const mockEngagementMetrics: EngagementMetric[] = [
  {
    date: "2024-02-01",
    taskCompletion: 75,
    feedbackReceived: 2,
    attendanceScore: 95,
    communicationScore: 85,
    overallScore: 85,
  },
  {
    date: "2024-02-02",
    taskCompletion: 80,
    feedbackReceived: 1,
    attendanceScore: 100,
    communicationScore: 90,
    overallScore: 87,
  },
  {
    date: "2024-02-03",
    taskCompletion: 65,
    feedbackReceived: 3,
    attendanceScore: 85,
    communicationScore: 75,
    overallScore: 78,
  },
  {
    date: "2024-02-04",
    taskCompletion: 90,
    feedbackReceived: 2,
    attendanceScore: 100,
    communicationScore: 95,
    overallScore: 92,
  },
];

export const mockEngagementHeatmap: EngagementHeatmap[] = [
  {
    weekNumber: 1,
    engagement: 85,
    activity: 90,
    feedback: 3,
    riskLevel: "low",
  },
  {
    weekNumber: 2,
    engagement: 78,
    activity: 75,
    feedback: 2,
    riskLevel: "low",
  },
  {
    weekNumber: 3,
    engagement: 92,
    activity: 95,
    feedback: 4,
    riskLevel: "low",
  },
  {
    weekNumber: 4,
    engagement: 65,
    activity: 60,
    feedback: 1,
    riskLevel: "medium",
  },
  {
    weekNumber: 5,
    engagement: 88,
    activity: 85,
    feedback: 3,
    riskLevel: "low",
  },
  {
    weekNumber: 6,
    engagement: 95,
    activity: 100,
    feedback: 5,
    riskLevel: "low",
  },
  {
    weekNumber: 7,
    engagement: 72,
    activity: 70,
    feedback: 2,
    riskLevel: "medium",
  },
  {
    weekNumber: 8,
    engagement: 89,
    activity: 88,
    feedback: 4,
    riskLevel: "low",
  },
];

export const mockProfessionalismScores: Record<string, ProfessionalismScore> = {
  mentee1: {
    punctuality: 98,
    deadlineAdherence: 95,
    communicationQuality: 92,
    responseTime: 89,
    overallRating: 93.5,
  },
  mentee2: {
    punctuality: 85,
    deadlineAdherence: 80,
    communicationQuality: 85,
    responseTime: 78,
    overallRating: 82,
  },
  mentee3: {
    punctuality: 92,
    deadlineAdherence: 88,
    communicationQuality: 90,
    responseTime: 85,
    overallRating: 88.75,
  },
};

// ============================================
// PREDICTIVE RISK MOCK DATA
// ============================================
export const mockPredictiveRisks: PredictiveRisk[] = [
  {
    menteeId: "mentee2",
    riskLevel: "medium",
    riskFactors: [
      "Declining engagement score",
      "Missed 2 recent deadlines",
      "Low feedback rating trend",
    ],
    recommendedActions: [
      "Schedule check-in with mentor",
      "Reduce workload temporarily",
      "Provide additional technical support",
    ],
    predictedAt: "2024-02-20",
  },
  {
    menteeId: "mentee3",
    riskLevel: "low",
    riskFactors: [],
    recommendedActions: [],
    predictedAt: "2024-02-20",
  },
];
