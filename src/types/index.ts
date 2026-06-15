/* ============================================
   ASSETSPHERE TYPE DEFINITIONS
   ============================================ */

// ---- Enums ----

export type UserRole = "platform_admin" | "company_admin" | "asset_manager" | "employee";

export type AssetStatus = "available" | "borrowed" | "reserved" | "assigned" | "maintenance" | "retired";

export type TicketStatus = "open" | "in-progress" | "resolved" | "closed";

export type TicketPriority = "low" | "medium" | "high" | "critical";

export type BorrowStatus = "pending" | "approved" | "rejected" | "returned" | "overdue";

export type ReservationStatus = "pending" | "approved" | "rejected" | "active" | "completed" | "cancelled";

export type MaintenanceStatus = "scheduled" | "in-progress" | "completed" | "cancelled";

// ---- Core Entities ----

export interface Company {
  id: string;
  name: string;
  code: string;
  logo?: string;
  plan: "starter" | "professional" | "enterprise";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  companyId: string;
  name: string;
  description?: string;
  managerId?: string;
  memberCount: number;
  createdAt: string;
}

export interface Location {
  id: string;
  companyId: string;
  name: string;
  address?: string;
  floor?: string;
  room?: string;
}

export interface User {
  id: string;
  companyId: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  departmentId?: string;
  department?: Department;
  avatar?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  // ── RBAC Extensions ──
  customRoleId?: string;
  mfaEnabled?: boolean;
  mustChangePassword?: boolean;
}

export interface Asset {
  id: string;
  companyId: string;
  name: string;
  assetId: string; // Human-readable asset code
  category: string;
  departmentId?: string;
  department?: Department;
  locationId?: string;
  location?: Location;
  assignedUserId?: string;
  assignedUser?: User;
  serialNumber?: string;
  brand?: string;
  model?: string;
  purchaseDate?: string;
  purchaseCost?: number;
  currentValue?: number;
  status: AssetStatus;
  warrantyExpiry?: string;
  qrCode?: string;
  photos?: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BorrowRequest {
  id: string;
  companyId: string;
  assetId: string;
  asset?: Asset;
  requesterId: string;
  requester?: User;
  approverId?: string;
  approver?: User;
  status: BorrowStatus;
  requestDate: string;
  expectedReturn: string;
  actualReturn?: string;
  reason: string;
  notes?: string;
  createdAt: string;
}

export interface Reservation {
  id: string;
  companyId: string;
  assetId: string;
  asset?: Asset;
  userId: string;
  user?: User;
  status: ReservationStatus;
  startDate: string;
  endDate: string;
  reason: string;
  notes?: string;
  createdAt: string;
}

export interface MaintenanceRecord {
  id: string;
  companyId: string;
  assetId: string;
  asset?: Asset;
  scheduledDate: string;
  completedDate?: string;
  status: MaintenanceStatus;
  type: "preventive" | "corrective" | "inspection";
  description: string;
  cost?: number;
  assignedTo?: string;
  assignee?: User;
  notes?: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  companyId: string;
  ticketNumber: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: string;
  assetId?: string;
  asset?: Asset;
  reporterId: string;
  reporter?: User;
  assigneeId?: string;
  assignee?: User;
  slaDeadline?: string;
  resolvedAt?: string;
  closedAt?: string;
  satisfaction?: number;
  messages?: TicketMessage[];
  createdAt: string;
  updatedAt: string;
  // ── SLA Timestamp Extensions ──
  firstAssignedAt?: string;
  firstResponseAt?: string;
  slaMetrics?: TicketSlaMetrics;
  // ── Rating ──
  rating?: TicketRating;
  // ── Escalation ──
  escalatedTo?: "company_admin" | "platform_admin";
  escalatedAt?: string;
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  senderId: string;
  sender?: User;
  message: string;
  attachments?: string[];
  isInternal: boolean;
  createdAt: string;
  // ── Chat Extensions (backward compatible) ──
  isSystemMessage?: boolean;
  isEdited?: boolean;
  editedAt?: string;
  readBy?: string[];
  replyToId?: string;
  mentionedUserIds?: string[];
  chatAttachments?: ChatAttachment[];
}

export interface AuditLog {
  id: string;
  companyId: string;
  userId: string;
  user?: User;
  action: string;
  entity: string;
  entityId: string;
  details: string;
  ipAddress?: string;
  createdAt: string;
  // ── Audit Extensions ──
  previousValue?: string;
  newValue?: string;
  deviceInfo?: string;
  ticketId?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  isRead: boolean;
  link?: string;
  createdAt: string;
}

// ---- Dashboard Stats ----

export interface DashboardStats {
  totalAssets: number;
  availableAssets: number;
  borrowedAssets: number;
  maintenanceAssets: number;
  openTickets: number;
  pendingRequests: number;
  activeUsers: number;
  departmentCount: number;
}

// ---- API Response Types ----

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ---- Auth Types ----

export interface LoginCredentials {
  companyCode: string;
  usernameOrEmail: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthState {
  user: User | null;
  company: Company | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
}

export interface Session {
  user: User;
  company: Company;
  token: string;
  refreshToken: string;
  expiresAt: string;
}

// ---- SLA Types ----

export type SlaMode = "business_hours" | "24_7";
export type SlaOutcome = "met" | "breached";

export interface SlaTarget {
  priority: TicketPriority;
  firstResponseMinutes: number;
  resolutionMinutes: number;
}

export interface TicketSlaMetrics {
  firstResponseTime?: number;   // minutes
  resolutionTime?: number;      // minutes
  closureTime?: number;         // minutes
  totalHandlingTime?: number;   // minutes
  firstResponseSla: SlaOutcome;
  resolutionSla: SlaOutcome;
}

// ---- Chat & Communication Types ----

export type MessageType = "user" | "internal_note" | "system";

export type SystemMessageTemplate =
  | "ticket_assigned"
  | "status_changed"
  | "ticket_escalated"
  | "sla_approaching"
  | "ticket_resolved"
  | "ticket_closed";

export interface ChatAttachment {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface TypingIndicator {
  ticketId: string;
  userId: string;
  isTyping: boolean;
  timestamp: string;
}

export interface DirectMessageThread {
  id: string;
  participants: string[];
  companyId: string;
  messages: TicketMessage[];
  createdAt: string;
}

export interface CommunicationRule {
  fromRole: UserRole;
  toRole: UserRole;
  allowed: boolean;
  requiresTicketContext: boolean;
}

// ---- Rating & Feedback Types ----

export interface TicketRating {
  id: string;
  ticketId: string;
  raterId: string;
  rater?: User;
  rating: 1 | 2 | 3 | 4 | 5;
  comment?: string;
  isHidden: boolean;
  hiddenBy?: string;
  hiddenReason?: string;
  createdAt: string;
}

// ---- Performance Metrics Types ----

export interface DateRange {
  start: string;
  end: string;
}

export interface IndividualPerformance {
  userId: string;
  user?: User;
  individualResolutions: number;
  collaborativeResolutions: number;
  avgFirstResponseMinutes: number;
  avgResolutionMinutes: number;
  avgRating: number;
  slaComplianceRate: number;
  reopenedTickets: number;
  escalationCount: number;
  period: DateRange;
}

export interface TeamPerformance {
  memberIds: string[];
  members?: User[];
  ticketsResolvedTogether: number;
  avgResolutionMinutes: number;
  avgRating: number;
  slaComplianceRate: number;
  satisfactionTrend: number[];
  period: DateRange;
}

export interface DepartmentPerformance {
  departmentId: string;
  department?: Department;
  ticketVolume: number;
  resolutionTrend: number[];
  avgRating: number;
  slaPerformanceRate: number;
  satisfactionTrend: number[];
  period: DateRange;
}

// ---- Reporting Types ----

export type ExportFormat = "pdf" | "excel" | "csv";

export interface ReportFilter {
  dateRange?: DateRange;
  resolverIds?: string[];
  teamIds?: string[];
  departmentIds?: string[];
  companyId?: string;
  priorities?: TicketPriority[];
  statuses?: TicketStatus[];
}

export interface ReportDefinition {
  id: string;
  name: string;
  description: string;
  category: string;
  requiredPermission: string;
  icon: string;
  lastGenerated?: string;
}

// ---- Impersonation ----

export interface ImpersonationSession {
  adminUserId: string;
  targetCompanyId: string;
  targetCompanyName: string;
  startedAt: string;
  reason?: string;
}
