// ============================================
// USER & AUTHENTICATION TYPES
// ============================================

export enum UserRole {
  SuperAdmin = "superadmin",
  Admin = "admin",
  Mentor = "mentor",
  Mentee = "mentee",
}

export enum MenteeStatus {
  Active = "Active",
  OnLeave = "On Leave",
  Completed = "Completed",
  Graduated = "Graduated",
  Hired = "Hired",
}

// ============================================
// MENTORSHIP PROGRAM & MENTOR MAPPING TYPES
// ============================================

export interface MentorshipProgram {
  id: string;
  name: string;
  year: number;
  description: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
}

export interface MentorMapping {
  id: string;
  programId: string;
  mentorId: string;
  menteeId: string;
  assignedAt: string;
  assignedBy: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  joinedAt: string;
}

export interface Mentor extends User {
  role: UserRole.Mentor;
  specialization: string;
  yearsOfExperience: number;
  assignedMentees: string[];
  rating?: number;
  bio?: string;
}

export interface Mentee extends User {
  role: UserRole.Mentee;
  mentorId?: string;
  joinDate: string;
  department: string;
  status: MenteeStatus;
  targetRole?: string;
  hireable?: boolean;
  programId?: string;
}

// ============================================
// TASK & LEARNING JOURNEY TYPES
// ============================================

export enum TaskStatus {
  Pending = "Pending",
  InProgress = "In Progress",
  Completed = "Completed",
  Blocked = "Blocked",
}

export enum TaskPriority {
  Low = "Low",
  Medium = "Medium",
  High = "High",
  Critical = "Critical",
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  progress: number;
  assignedTo: string;
  createdBy: string;
  createdAt: string;
  category?: string;
  estimatedHours?: number;
}

export interface Milestone {
  id: string;
  name: string;
  date: string;
  status: TaskStatus;
  description: string;
  weekNumber?: number;
  isKeystoneEvent?: boolean;
}

export interface LearningJourney {
  id: string;
  menteeId: string;
  tasks: Task[];
  milestones: Milestone[];
  progress30Days: number;
  progress60Days: number;
  progress90Days: number;
  startDate: string;
  version: number;
}

// ============================================
// FEEDBACK & ASSESSMENT TYPES
// ============================================

export enum FeedbackType {
  Technical = "Technical",
  Behavioral = "Behavioral",
  Performance = "Performance",
  General = "General",
}

export interface Feedback {
  id: string;
  mentorId: string;
  menteeId: string;
  type: FeedbackType;
  title: string;
  content: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
  actionItems?: string[];
}

export interface Assessment {
  id: string;
  menteeId: string;
  mentorId: string;
  weekNumber: number;
  overallScore: number;
  technicalScore: number;
  behavioralScore: number;
  feedbackSummary: string;
  completedAt: string;
}

// ============================================
// NOTIFICATION TYPES
// ============================================

export enum NotificationType {
  MilestoneReminder = "milestone_reminder",
  TaskDue = "task_due",
  TaskOverdue = "task_overdue",
  FeedbackPending = "feedback_pending",
  AssessmentReady = "assessment_ready",
  BadgeEarned = "badge_earned",
  MentorshipUpdate = "mentorship_update",
  MentorAssigned = "mentor_assigned",
  MenteeAssigned = "mentee_assigned",
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  relatedId?: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

// ============================================
// GAMIFICATION TYPES
// ============================================

export enum BadgeType {
  EarlyBird = "early_bird",
  TaskMaster = "task_master",
  FeedbackChampion = "feedback_champion",
  MilestoneReacher = "milestone_reacher",
  ConsistencyKing = "consistency_king",
  TopPerformer = "top_performer",
  MentorshipLeader = "mentorship_leader",
  SkillBuilder = "skill_builder",
}

export interface Badge {
  id: string;
  type: BadgeType;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export interface LeaderboardEntry {
  userId: string;
  name: string;
  avatar?: string;
  score: number;
  rank: number;
  badges: Badge[];
  completedTasks: number;
  streakDays: number;
}

// ============================================
// TALENT DISCOVERY & HIRING TYPES
// ============================================

export interface SkillEndorsement {
  skillId: string;
  skillName: string;
  endorsementCount: number;
  proficiency: "Beginner" | "Intermediate" | "Advanced" | "Expert";
}

export interface PerformancePortfolio {
  menteeId: string;
  artifacts: ProjectArtifact[];
  skillsGrowth: SkillEndorsement[];
  hirabilityScore: number;
  conversionReady: boolean;
  outcomes: OutcomeMetric[];
}

export interface ProjectArtifact {
  id: string;
  title: string;
  description: string;
  fileUrl?: string;
  type: "code" | "document" | "presentation" | "link";
  uploadedAt: string;
  rating?: number;
}

export interface OutcomeMetric {
  name: string;
  value: number | string;
  target?: number | string;
  trend?: "up" | "down" | "stable";
}

// ============================================
// ANALYTICS & ENGAGEMENT TYPES
// ============================================

export interface EngagementMetric {
  date: string;
  taskCompletion: number;
  feedbackReceived: number;
  attendanceScore: number;
  communicationScore: number;
  overallScore: number;
}

export interface ProfessionalismScore {
  punctuality: number;
  deadlineAdherence: number;
  communicationQuality: number;
  responseTime: number;
  overallRating: number;
}

export interface EngagementHeatmap {
  weekNumber: number;
  engagement: number;
  activity: number;
  feedback: number;
  riskLevel: "low" | "medium" | "high";
}

// ============================================
// DASHBOARD & OVERVIEW TYPES
// ============================================

export interface AdminDashboardMetrics {
  totalMentees: number;
  totalMentors: number;
  activePrograms: number;
  completionRate: number;
  atRiskCount: number;
  averageHirabilityScore: number;
}

export interface ProgressOverview {
  totalProgress: number;
  tasksCompleted: number;
  tasksInProgress: number;
  tasksPending: number;
  tasksBlocked: number;
}

export interface MentorshipMetrics {
  menteeCount: number;
  averageMenteeProgress: number;
  feedbackGiven: number;
  milestonesAchieved: number;
  mentorScore: number;
}

// ============================================
// AI & PREDICTIVE TYPES
// ============================================

export interface PredictiveRisk {
  menteeId: string;
  riskLevel: "low" | "medium" | "high";
  riskFactors: string[];
  recommendedActions: string[];
  predictedAt: string;
}

export interface AICoachMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  suggestions?: string[];
}

export interface LearningPath {
  id: string;
  menteeId: string;
  title: string;
  description: string;
  skills: string[];
  estimatedWeeks: number;
  generatedByAI: boolean;
  modules: LearningModule[];
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  resources?: string[];
}
