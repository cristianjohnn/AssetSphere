import type {
  User, Company, Asset, Department, Location,
  BorrowRequest, Reservation, MaintenanceRecord,
  Ticket, TicketMessage, AuditLog, Notification,
  DashboardStats, TicketRating, IndividualPerformance,
  TeamPerformance, DepartmentPerformance, TicketSlaMetrics,
  CommunicationRule,
} from "@/types";
import type { RoleTemplate, SystemRole } from "@/lib/rbac/roles";
import type { UserPermissionOverride, DepartmentRestriction } from "@/lib/rbac/resolve-access";
import { PERMISSIONS } from "@/lib/rbac/permissions";
import { DEFAULT_ROLE_PERMISSIONS, SYSTEM_ROLE_TEMPLATES } from "@/lib/rbac/roles";

// ---- Company ----
export const mockCompany: Company = {
  id: "comp-001",
  name: "Acme Corporation",
  code: "ACME2024",
  plan: "professional",
  isActive: true,
  createdAt: "2024-01-15T00:00:00Z",
  updatedAt: "2024-06-01T00:00:00Z",
};

// ---- Departments ----
export const mockDepartments: Department[] = [
  { id: "dept-001", companyId: "comp-001", name: "Engineering", description: "Software development team", memberCount: 24, createdAt: "2024-01-15T00:00:00Z" },
  { id: "dept-002", companyId: "comp-001", name: "Marketing", description: "Brand and growth team", memberCount: 12, createdAt: "2024-01-15T00:00:00Z" },
  { id: "dept-003", companyId: "comp-001", name: "Human Resources", description: "People operations", memberCount: 8, createdAt: "2024-02-01T00:00:00Z" },
  { id: "dept-004", companyId: "comp-001", name: "Finance", description: "Financial operations", memberCount: 6, createdAt: "2024-02-01T00:00:00Z" },
  { id: "dept-005", companyId: "comp-001", name: "Operations", description: "Business operations", memberCount: 15, createdAt: "2024-03-01T00:00:00Z" },
];

// ---- Locations ----
export const mockLocations: Location[] = [
  { id: "loc-001", companyId: "comp-001", name: "HQ - Main Building", address: "123 Tech Street", floor: "1-5", room: "All" },
  { id: "loc-002", companyId: "comp-001", name: "HQ - Annex", address: "125 Tech Street", floor: "1-2" },
  { id: "loc-003", companyId: "comp-001", name: "Remote Office - LA", address: "456 Innovation Blvd, LA" },
  { id: "loc-004", companyId: "comp-001", name: "Warehouse", address: "789 Storage Lane" },
];

// ---- Users ----
export const mockUsers: User[] = [
  { id: "user-001", companyId: "comp-001", email: "admin@acme.com", username: "admin", firstName: "Sarah", lastName: "Chen", role: "company_admin", departmentId: "dept-001", isActive: true, lastLogin: "2024-06-10T14:30:00Z", createdAt: "2024-01-15T00:00:00Z" },
  { id: "user-002", companyId: "comp-001", email: "john.m@acme.com", username: "john.m", firstName: "John", lastName: "Mitchell", role: "asset_manager", departmentId: "dept-001", isActive: true, lastLogin: "2024-06-10T09:15:00Z", createdAt: "2024-01-20T00:00:00Z" },
  { id: "user-003", companyId: "comp-001", email: "emma.w@acme.com", username: "emma.w", firstName: "Emma", lastName: "Wilson", role: "employee", departmentId: "dept-002", isActive: true, lastLogin: "2024-06-09T16:45:00Z", createdAt: "2024-02-01T00:00:00Z" },
  { id: "user-004", companyId: "comp-001", email: "mike.j@acme.com", username: "mike.j", firstName: "Michael", lastName: "Johnson", role: "employee", departmentId: "dept-001", isActive: true, lastLogin: "2024-06-10T11:20:00Z", createdAt: "2024-02-15T00:00:00Z" },
  { id: "user-005", companyId: "comp-001", email: "lisa.r@acme.com", username: "lisa.r", firstName: "Lisa", lastName: "Rodriguez", role: "employee", departmentId: "dept-003", isActive: true, lastLogin: "2024-06-08T10:00:00Z", createdAt: "2024-03-01T00:00:00Z" },
  { id: "user-006", companyId: "comp-001", email: "david.k@acme.com", username: "david.k", firstName: "David", lastName: "Kim", role: "asset_manager", departmentId: "dept-005", isActive: true, lastLogin: "2024-06-10T08:30:00Z", createdAt: "2024-03-15T00:00:00Z" },
  { id: "user-007", companyId: "comp-001", email: "alex.t@acme.com", username: "alex.t", firstName: "Alex", lastName: "Thompson", role: "employee", departmentId: "dept-004", isActive: false, lastLogin: "2024-05-01T14:00:00Z", createdAt: "2024-01-20T00:00:00Z" },
];

// ---- Platform Administrator (no company restriction) ----
export const mockPlatformAdmin: User = {
  id: "user-platform-001",
  companyId: "", // Platform admin is not bound to a company
  email: "platform@assetsphere.io",
  username: "platform.admin",
  firstName: "Marcus",
  lastName: "Rivera",
  role: "platform_admin",
  isActive: true,
  lastLogin: "2024-06-10T16:00:00Z",
  createdAt: "2023-01-01T00:00:00Z",
  mfaEnabled: true,
};

// ---- All users including platform admin (for user-switcher) ----
export const allMockUsers: User[] = [mockPlatformAdmin, ...mockUsers];

// ---- Role Templates ----
export const mockRoleTemplates: RoleTemplate[] = [...SYSTEM_ROLE_TEMPLATES];

// ---- Custom Role Example ----
export const mockCustomRole: RoleTemplate = {
  id: "role-custom-senior-tech",
  role: "asset_manager" as SystemRole,
  name: "Senior Technician",
  description: "Asset Manager with additional maintenance and report permissions",
  permissions: [
    ...DEFAULT_ROLE_PERMISSIONS.asset_manager,
    PERMISSIONS.REPORTS_VIEW_PERFORMANCE,
    PERMISSIONS.REPORTS_VIEW_SLA,
  ],
  inheritsFrom: ["employee"],
  isSystem: false,
  companyId: "comp-001",
  baseRole: "asset_manager",
};

// ---- Per-User Permission Overrides ----
export const mockUserPermissionOverrides: UserPermissionOverride[] = [
  {
    // Emma Wilson (employee) granted borrow.approve for her department
    userId: "user-003",
    grantedPermissions: [PERMISSIONS.BORROW_APPROVE],
    restrictedPermissions: [],
    grantedBy: "user-001",
    grantedAt: "2024-05-15T10:00:00Z",
  },
  {
    // David Kim (asset_manager) restricted from financial reports
    userId: "user-006",
    grantedPermissions: [],
    restrictedPermissions: [PERMISSIONS.REPORTS_VIEW_FINANCIAL],
    grantedBy: "user-001",
    grantedAt: "2024-04-20T14:00:00Z",
  },
];

// ---- Department Restrictions ----
export const mockDepartmentRestrictions: DepartmentRestriction[] = [
  {
    // Lisa Rodriguez (HR employee) restricted to HR department
    userId: "user-005",
    departmentIds: ["dept-003"],
    crossDepartment: false,
  },
  {
    // Michael Johnson (Engineering employee) restricted to Engineering
    userId: "user-004",
    departmentIds: ["dept-001"],
    crossDepartment: false,
  },
];

// Helpers to look up overrides/restrictions for a user
export function getOverridesForUser(userId: string): UserPermissionOverride | null {
  return mockUserPermissionOverrides.find((o) => o.userId === userId) ?? null;
}

export function getDepartmentRestrictionForUser(userId: string): DepartmentRestriction | null {
  return mockDepartmentRestrictions.find((r) => r.userId === userId) ?? null;
}

// ---- Assets ----
export const mockAssets: Asset[] = [
  { id: "asset-001", companyId: "comp-001", name: "MacBook Pro 16\"", assetId: "AST-001", category: "Laptop", departmentId: "dept-001", department: mockDepartments[0], locationId: "loc-001", assignedUserId: "user-004", serialNumber: "C02G419MD9S", brand: "Apple", model: "MacBook Pro 16\" M3 Max", purchaseDate: "2024-01-20", purchaseCost: 3499, currentValue: 2999, status: "assigned", warrantyExpiry: "2027-01-20", notes: "Engineering workstation", createdAt: "2024-01-20T00:00:00Z", updatedAt: "2024-06-01T00:00:00Z" },
  { id: "asset-002", companyId: "comp-001", name: "Dell UltraSharp 32\"", assetId: "AST-002", category: "Monitor", departmentId: "dept-001", department: mockDepartments[0], locationId: "loc-001", status: "available", serialNumber: "DL4K32S001", brand: "Dell", model: "U3223QE", purchaseDate: "2024-02-10", purchaseCost: 899, currentValue: 799, warrantyExpiry: "2027-02-10", createdAt: "2024-02-10T00:00:00Z", updatedAt: "2024-06-01T00:00:00Z" },
  { id: "asset-003", companyId: "comp-001", name: "iPhone 15 Pro", assetId: "AST-003", category: "Mobile Device", departmentId: "dept-002", department: mockDepartments[1], locationId: "loc-001", assignedUserId: "user-003", serialNumber: "IP15P001", brand: "Apple", model: "iPhone 15 Pro 256GB", purchaseDate: "2024-03-01", purchaseCost: 1199, currentValue: 999, status: "assigned", warrantyExpiry: "2025-03-01", createdAt: "2024-03-01T00:00:00Z", updatedAt: "2024-06-01T00:00:00Z" },
  { id: "asset-004", companyId: "comp-001", name: "Standing Desk", assetId: "AST-004", category: "Furniture", departmentId: "dept-001", department: mockDepartments[0], locationId: "loc-001", status: "available", brand: "Uplift", model: "V2 72\"", purchaseDate: "2024-01-15", purchaseCost: 799, currentValue: 699, createdAt: "2024-01-15T00:00:00Z", updatedAt: "2024-06-01T00:00:00Z" },
  { id: "asset-005", companyId: "comp-001", name: "Epson Projector", assetId: "AST-005", category: "AV Equipment", departmentId: "dept-002", department: mockDepartments[1], locationId: "loc-002", status: "borrowed", serialNumber: "EP500W001", brand: "Epson", model: "PowerLite 500W", purchaseDate: "2023-06-15", purchaseCost: 1299, currentValue: 899, warrantyExpiry: "2025-06-15", createdAt: "2023-06-15T00:00:00Z", updatedAt: "2024-06-05T00:00:00Z" },
  { id: "asset-006", companyId: "comp-001", name: "Canon DSLR Camera", assetId: "AST-006", category: "Camera", departmentId: "dept-002", department: mockDepartments[1], locationId: "loc-001", status: "reserved", serialNumber: "CN5DMK4001", brand: "Canon", model: "EOS 5D Mark IV", purchaseDate: "2023-09-01", purchaseCost: 2499, currentValue: 1899, warrantyExpiry: "2025-09-01", createdAt: "2023-09-01T00:00:00Z", updatedAt: "2024-06-08T00:00:00Z" },
  { id: "asset-007", companyId: "comp-001", name: "ThinkPad X1 Carbon", assetId: "AST-007", category: "Laptop", departmentId: "dept-004", department: mockDepartments[3], locationId: "loc-001", status: "maintenance", serialNumber: "LN-X1C-G11-001", brand: "Lenovo", model: "ThinkPad X1 Carbon Gen 11", purchaseDate: "2023-11-01", purchaseCost: 1849, currentValue: 1449, warrantyExpiry: "2026-11-01", notes: "Screen flickering issue", createdAt: "2023-11-01T00:00:00Z", updatedAt: "2024-06-09T00:00:00Z" },
  { id: "asset-008", companyId: "comp-001", name: "HP LaserJet Pro", assetId: "AST-008", category: "Printer", departmentId: "dept-003", department: mockDepartments[2], locationId: "loc-001", status: "available", serialNumber: "HP-LJ-PRO-001", brand: "HP", model: "LaserJet Pro M404dn", purchaseDate: "2024-04-01", purchaseCost: 349, currentValue: 299, warrantyExpiry: "2027-04-01", createdAt: "2024-04-01T00:00:00Z", updatedAt: "2024-06-01T00:00:00Z" },
  { id: "asset-009", companyId: "comp-001", name: "Sony Headphones", assetId: "AST-009", category: "Audio", departmentId: "dept-001", department: mockDepartments[0], locationId: "loc-001", status: "retired", serialNumber: "SNY-WH1K-001", brand: "Sony", model: "WH-1000XM4", purchaseDate: "2022-01-15", purchaseCost: 349, currentValue: 99, warrantyExpiry: "2024-01-15", notes: "Battery degraded beyond acceptable levels", createdAt: "2022-01-15T00:00:00Z", updatedAt: "2024-05-01T00:00:00Z" },
  { id: "asset-010", companyId: "comp-001", name: "Conference Room AV System", assetId: "AST-010", category: "AV Equipment", departmentId: "dept-005", department: mockDepartments[4], locationId: "loc-001", status: "available", brand: "Poly", model: "Studio X70", purchaseDate: "2024-05-01", purchaseCost: 5999, currentValue: 5499, warrantyExpiry: "2027-05-01", createdAt: "2024-05-01T00:00:00Z", updatedAt: "2024-06-01T00:00:00Z" },
];

// ---- Borrow Requests ----
export const mockBorrowRequests: BorrowRequest[] = [
  { id: "borrow-001", companyId: "comp-001", assetId: "asset-005", asset: mockAssets[4], requesterId: "user-003", requester: mockUsers[2], approverId: "user-002", approver: mockUsers[1], status: "approved", requestDate: "2024-06-01", expectedReturn: "2024-06-15", reason: "Product launch event photography", createdAt: "2024-06-01T00:00:00Z" },
  { id: "borrow-002", companyId: "comp-001", assetId: "asset-002", requesterId: "user-004", requester: mockUsers[3], status: "pending", requestDate: "2024-06-10", expectedReturn: "2024-06-20", reason: "Need extra monitor for dual-screen development", createdAt: "2024-06-10T00:00:00Z" },
  { id: "borrow-003", companyId: "comp-001", assetId: "asset-008", requesterId: "user-005", requester: mockUsers[4], approverId: "user-002", approver: mockUsers[1], status: "returned", requestDate: "2024-05-15", expectedReturn: "2024-05-25", actualReturn: "2024-05-24", reason: "Print training materials", createdAt: "2024-05-15T00:00:00Z" },
  { id: "borrow-004", companyId: "comp-001", assetId: "asset-010", requesterId: "user-003", requester: mockUsers[2], status: "pending", requestDate: "2024-06-11", expectedReturn: "2024-06-12", reason: "Client presentation setup", createdAt: "2024-06-11T00:00:00Z" },
  { id: "borrow-005", companyId: "comp-001", assetId: "asset-004", requesterId: "user-006", requester: mockUsers[5], approverId: "user-001", approver: mockUsers[0], status: "rejected", requestDate: "2024-06-08", expectedReturn: "2024-07-08", reason: "Temporary desk replacement", notes: "Request denied - asset already allocated for new hire", createdAt: "2024-06-08T00:00:00Z" },
];

// ---- Reservations ----
export const mockReservations: Reservation[] = [
  { id: "res-001", companyId: "comp-001", assetId: "asset-006", asset: mockAssets[5], userId: "user-003", user: mockUsers[2], status: "approved", startDate: "2024-06-15", endDate: "2024-06-17", reason: "Marketing photoshoot", createdAt: "2024-06-08T00:00:00Z" },
  { id: "res-002", companyId: "comp-001", assetId: "asset-010", asset: mockAssets[9], userId: "user-004", user: mockUsers[3], status: "pending", startDate: "2024-06-20", endDate: "2024-06-20", reason: "Team demo day", createdAt: "2024-06-10T00:00:00Z" },
  { id: "res-003", companyId: "comp-001", assetId: "asset-005", asset: mockAssets[4], userId: "user-005", user: mockUsers[4], status: "completed", startDate: "2024-05-20", endDate: "2024-05-22", reason: "Training session", createdAt: "2024-05-15T00:00:00Z" },
];

// ---- Maintenance Records ----
export const mockMaintenanceRecords: MaintenanceRecord[] = [
  { id: "maint-001", companyId: "comp-001", assetId: "asset-007", asset: mockAssets[6], scheduledDate: "2024-06-12", status: "in-progress", type: "corrective", description: "Screen flickering diagnosis and repair", cost: 350, assignedTo: "user-002", assignee: mockUsers[1], createdAt: "2024-06-09T00:00:00Z" },
  { id: "maint-002", companyId: "comp-001", assetId: "asset-008", asset: mockAssets[7], scheduledDate: "2024-06-15", status: "scheduled", type: "preventive", description: "Quarterly printer maintenance - cleaning and toner replacement", cost: 120, assignedTo: "user-006", assignee: mockUsers[5], createdAt: "2024-06-01T00:00:00Z" },
  { id: "maint-003", companyId: "comp-001", assetId: "asset-005", asset: mockAssets[4], scheduledDate: "2024-05-30", completedDate: "2024-05-30", status: "completed", type: "inspection", description: "Annual projector bulb inspection", cost: 50, assignedTo: "user-006", assignee: mockUsers[5], createdAt: "2024-05-25T00:00:00Z" },
];

// ---- Tickets (with SLA timestamps) ----
export const mockTickets: Ticket[] = [
  {
    id: "ticket-001", companyId: "comp-001", ticketNumber: "TKT-001", title: "Laptop running extremely slow", description: "My MacBook Pro has been running very slow for the past two days. Applications take forever to load and the fan runs constantly.", status: "open", priority: "high", category: "Hardware", assetId: "asset-001", asset: mockAssets[0], reporterId: "user-004", reporter: mockUsers[3], assigneeId: "user-002", assignee: mockUsers[1], slaDeadline: "2024-06-12T14:00:00Z", createdAt: "2024-06-10T09:00:00Z", updatedAt: "2024-06-10T14:00:00Z",
    firstAssignedAt: "2024-06-10T09:15:00Z",
    firstResponseAt: "2024-06-10T10:30:00Z",
    slaMetrics: { firstResponseTime: 90, resolutionTime: undefined, closureTime: undefined, totalHandlingTime: undefined, firstResponseSla: "breached", resolutionSla: "met" },
    messages: [
      { id: "msg-001", ticketId: "ticket-001", senderId: "user-004", sender: mockUsers[3], message: "The laptop has been extremely slow since Monday. I've tried restarting multiple times but the issue persists.", isInternal: false, createdAt: "2024-06-10T09:00:00Z" },
      { id: "msg-sys-001", ticketId: "ticket-001", senderId: "system", message: "Ticket assigned to John Mitchell", isInternal: false, isSystemMessage: true, createdAt: "2024-06-10T09:15:00Z" },
      { id: "msg-002", ticketId: "ticket-001", senderId: "user-002", sender: mockUsers[1], message: "Hi Michael, I'll schedule a diagnostic. Can you bring it to IT desk at floor 2?", isInternal: false, createdAt: "2024-06-10T10:30:00Z" },
      { id: "msg-003", ticketId: "ticket-001", senderId: "user-002", sender: mockUsers[1], message: "Possible thermal throttling. Need to check thermal paste and fans.", isInternal: true, createdAt: "2024-06-10T11:00:00Z" },
    ],
  },
  {
    id: "ticket-002", companyId: "comp-001", ticketNumber: "TKT-002", title: "Request for additional monitor", description: "Need a second monitor for productivity. Currently working with only one screen.", status: "in-progress", priority: "medium", category: "Equipment Request", reporterId: "user-003", reporter: mockUsers[2], assigneeId: "user-006", assignee: mockUsers[5], slaDeadline: "2024-06-14T17:00:00Z", createdAt: "2024-06-09T14:00:00Z", updatedAt: "2024-06-10T09:00:00Z",
    firstAssignedAt: "2024-06-09T14:30:00Z",
    firstResponseAt: "2024-06-10T09:00:00Z",
    slaMetrics: { firstResponseTime: 1140, resolutionTime: undefined, closureTime: undefined, totalHandlingTime: undefined, firstResponseSla: "breached", resolutionSla: "met" },
    messages: [
      { id: "msg-004", ticketId: "ticket-002", senderId: "user-003", sender: mockUsers[2], message: "I'd like to request a second monitor for my workstation. Working with design tools on a single screen is limiting.", isInternal: false, createdAt: "2024-06-09T14:00:00Z" },
      { id: "msg-sys-002", ticketId: "ticket-002", senderId: "system", message: "Ticket assigned to David Kim", isInternal: false, isSystemMessage: true, createdAt: "2024-06-09T14:30:00Z" },
      { id: "msg-sys-003", ticketId: "ticket-002", senderId: "system", message: "Status changed from Open to In Progress", isInternal: false, isSystemMessage: true, createdAt: "2024-06-10T09:00:00Z" },
      { id: "msg-005", ticketId: "ticket-002", senderId: "user-006", sender: mockUsers[5], message: "We have Dell UltraSharp monitors available. I'll check inventory and allocate one.", isInternal: false, createdAt: "2024-06-10T09:00:00Z" },
      { id: "msg-006", ticketId: "ticket-002", senderId: "user-006", sender: mockUsers[5], message: "Budget approved for Marketing dept. Allocating AST-002.", isInternal: true, createdAt: "2024-06-10T09:15:00Z" },
    ],
  },
  {
    id: "ticket-003", companyId: "comp-001", ticketNumber: "TKT-003", title: "Printer paper jam", description: "The HP printer on 3rd floor keeps jamming.", status: "resolved", priority: "low", category: "Hardware", assetId: "asset-008", asset: mockAssets[7], reporterId: "user-005", reporter: mockUsers[4], assigneeId: "user-006", assignee: mockUsers[5], resolvedAt: "2024-06-08T16:00:00Z", satisfaction: 5, createdAt: "2024-06-07T10:00:00Z", updatedAt: "2024-06-08T16:00:00Z",
    firstAssignedAt: "2024-06-07T10:30:00Z",
    firstResponseAt: "2024-06-07T11:00:00Z",
    slaMetrics: { firstResponseTime: 60, resolutionTime: 1800, closureTime: undefined, totalHandlingTime: 1800, firstResponseSla: "met", resolutionSla: "met" },
    messages: [],
  },
  {
    id: "ticket-004", companyId: "comp-001", ticketNumber: "TKT-004", title: "VPN connection dropping frequently", description: "VPN disconnects every 10-15 minutes when working from home.", status: "open", priority: "critical", category: "Network", reporterId: "user-004", reporter: mockUsers[3], slaDeadline: "2024-06-11T12:00:00Z", createdAt: "2024-06-10T16:00:00Z", updatedAt: "2024-06-10T16:00:00Z",
    // Not yet assigned — SLA clock is ticking
    slaMetrics: { firstResponseTime: undefined, resolutionTime: undefined, closureTime: undefined, totalHandlingTime: undefined, firstResponseSla: "breached", resolutionSla: "met" },
    messages: [],
  },
];

// ---- Ticket Ratings ----
export const mockTicketRatings: TicketRating[] = [
  {
    id: "rating-001", ticketId: "ticket-003", raterId: "user-005",
    rater: mockUsers[4], rating: 5, comment: "Fixed quickly! Great job.",
    isHidden: false, createdAt: "2024-06-08T17:00:00Z",
  },
];

// ---- Audit Logs ----
export const mockAuditLogs: AuditLog[] = [
  { id: "audit-001", companyId: "comp-001", userId: "user-001", user: mockUsers[0], action: "LOGIN", entity: "User", entityId: "user-001", details: "User logged in successfully", ipAddress: "192.168.1.100", createdAt: "2024-06-10T14:30:00Z" },
  { id: "audit-002", companyId: "comp-001", userId: "user-002", user: mockUsers[1], action: "BORROW_APPROVE", entity: "BorrowRequest", entityId: "borrow-001", details: "Approved borrow request for Epson Projector", previousValue: "pending", newValue: "approved", createdAt: "2024-06-10T10:15:00Z" },
  { id: "audit-003", companyId: "comp-001", userId: "user-001", user: mockUsers[0], action: "CREATE_USER", entity: "User", entityId: "user-007", details: "Created new user: Alex Thompson", createdAt: "2024-06-09T09:00:00Z" },
  { id: "audit-004", companyId: "comp-001", userId: "user-002", user: mockUsers[1], action: "ASSET_UPDATE", entity: "Asset", entityId: "asset-007", details: "Changed status from 'Available' to 'Maintenance'", previousValue: "available", newValue: "maintenance", createdAt: "2024-06-09T15:30:00Z" },
  { id: "audit-005", companyId: "comp-001", userId: "user-006", user: mockUsers[5], action: "TICKET_RESOLVE", entity: "Ticket", entityId: "ticket-003", details: "Resolved ticket: Printer paper jam", previousValue: "open", newValue: "resolved", createdAt: "2024-06-08T16:00:00Z" },
  { id: "audit-006", companyId: "comp-001", userId: "user-001", user: mockUsers[0], action: "DEPARTMENT_UPDATE", entity: "Department", entityId: "dept-001", details: "Updated department description", createdAt: "2024-06-08T11:00:00Z" },
  { id: "audit-007", companyId: "comp-001", userId: "user-001", user: mockUsers[0], action: "PASSWORD_RESET", entity: "User", entityId: "user-005", details: "Password reset initiated for user lisa.r", createdAt: "2024-06-07T14:00:00Z" },
  { id: "audit-008", companyId: "", userId: "user-platform-001", action: "IMPERSONATION_START", entity: "Company", entityId: "comp-001", details: "Platform admin began impersonating Acme Corporation", createdAt: "2024-06-06T09:00:00Z" },
  { id: "audit-009", companyId: "comp-001", userId: "user-001", user: mockUsers[0], action: "PERMISSION_GRANT", entity: "User", entityId: "user-003", details: "Granted borrow.approve to Emma Wilson", newValue: "borrow.approve", createdAt: "2024-05-15T10:00:00Z" },
];

// ---- Notifications ----
export const mockNotifications: Notification[] = [
  { id: "notif-001", userId: "user-001", title: "New Borrow Request", message: "Michael Johnson requested to borrow Dell UltraSharp 32\" monitor", type: "info", isRead: false, link: "/borrow-requests", createdAt: "2024-06-10T11:30:00Z" },
  { id: "notif-002", userId: "user-001", title: "Ticket Escalated", message: "VPN connection ticket escalated to critical priority", type: "warning", isRead: false, link: "/tickets/ticket-004", createdAt: "2024-06-10T16:05:00Z" },
  { id: "notif-003", userId: "user-001", title: "Maintenance Completed", message: "Projector inspection completed successfully", type: "success", isRead: true, link: "/maintenance", createdAt: "2024-06-08T16:30:00Z" },
  { id: "notif-004", userId: "user-001", title: "Asset Warranty Expiring", message: "iPhone 15 Pro warranty expires in 90 days", type: "warning", isRead: false, link: "/assets/asset-003", createdAt: "2024-06-05T09:00:00Z" },
  { id: "notif-005", userId: "user-001", title: "New User Created", message: "Alex Thompson has been added to Finance department", type: "info", isRead: true, link: "/users", createdAt: "2024-06-03T10:00:00Z" },
];

// ---- Dashboard Stats ----
export const mockDashboardStats: DashboardStats = {
  totalAssets: 10,
  availableAssets: 4,
  borrowedAssets: 1,
  maintenanceAssets: 1,
  openTickets: 2,
  pendingRequests: 2,
  activeUsers: 6,
  departmentCount: 5,
};

// ---- Performance Metrics (Mock) ----
export const mockIndividualPerformance: IndividualPerformance[] = [
  {
    userId: "user-002", user: mockUsers[1],
    individualResolutions: 5, collaborativeResolutions: 2,
    avgFirstResponseMinutes: 15, avgResolutionMinutes: 138,
    avgRating: 4.9, slaComplianceRate: 96,
    reopenedTickets: 1, escalationCount: 0,
    period: { start: "2024-05-01", end: "2024-06-10" },
  },
  {
    userId: "user-006", user: mockUsers[5],
    individualResolutions: 3, collaborativeResolutions: 2,
    avgFirstResponseMinutes: 25, avgResolutionMinutes: 180,
    avgRating: 4.7, slaComplianceRate: 91,
    reopenedTickets: 0, escalationCount: 1,
    period: { start: "2024-05-01", end: "2024-06-10" },
  },
];

export const mockTeamPerformance: TeamPerformance[] = [
  {
    memberIds: ["user-002", "user-006"], members: [mockUsers[1], mockUsers[5]],
    ticketsResolvedTogether: 4, avgResolutionMinutes: 180,
    avgRating: 5.0, slaComplianceRate: 100,
    satisfactionTrend: [4.8, 4.9, 5.0, 5.0, 4.9, 5.0],
    period: { start: "2024-05-01", end: "2024-06-10" },
  },
];

export const mockDepartmentPerformance: DepartmentPerformance[] = [
  {
    departmentId: "dept-001", department: mockDepartments[0],
    ticketVolume: 12, resolutionTrend: [2, 3, 1, 4, 2],
    avgRating: 4.8, slaPerformanceRate: 94,
    satisfactionTrend: [4.6, 4.7, 4.8, 4.9, 4.8],
    period: { start: "2024-05-01", end: "2024-06-10" },
  },
  {
    departmentId: "dept-003", department: mockDepartments[2],
    ticketVolume: 5, resolutionTrend: [1, 1, 0, 2, 1],
    avgRating: 4.5, slaPerformanceRate: 88,
    satisfactionTrend: [4.3, 4.4, 4.5, 4.6, 4.5],
    period: { start: "2024-05-01", end: "2024-06-10" },
  },
  {
    departmentId: "dept-005", department: mockDepartments[4],
    ticketVolume: 8, resolutionTrend: [1, 2, 2, 1, 2],
    avgRating: 4.6, slaPerformanceRate: 90,
    satisfactionTrend: [4.4, 4.5, 4.6, 4.7, 4.6],
    period: { start: "2024-05-01", end: "2024-06-10" },
  },
];

// ---- Communication Rules ----
export const mockCommunicationRules: CommunicationRule[] = [
  { fromRole: "employee", toRole: "asset_manager", allowed: true, requiresTicketContext: true },
  { fromRole: "asset_manager", toRole: "employee", allowed: true, requiresTicketContext: true },
  { fromRole: "asset_manager", toRole: "company_admin", allowed: true, requiresTicketContext: false },
  { fromRole: "company_admin", toRole: "asset_manager", allowed: true, requiresTicketContext: false },
  { fromRole: "company_admin", toRole: "platform_admin", allowed: true, requiresTicketContext: false },
  { fromRole: "platform_admin", toRole: "company_admin", allowed: true, requiresTicketContext: false },
  // Blocked paths
  { fromRole: "employee", toRole: "company_admin", allowed: false, requiresTicketContext: false },
  { fromRole: "employee", toRole: "platform_admin", allowed: false, requiresTicketContext: false },
  { fromRole: "asset_manager", toRole: "platform_admin", allowed: false, requiresTicketContext: false },
  { fromRole: "platform_admin", toRole: "employee", allowed: false, requiresTicketContext: false },
  { fromRole: "platform_admin", toRole: "asset_manager", allowed: false, requiresTicketContext: false },
];

// ---- SLA Configuration ----
export const mockSlaConfig = {
  mode: "business_hours" as const,
  businessHours: { timezone: "America/New_York", workdays: [1, 2, 3, 4, 5], startHour: 9, endHour: 18, holidays: [] as string[] },
  targets: {
    low: { firstResponseMinutes: 480, resolutionMinutes: 4320 },
    medium: { firstResponseMinutes: 240, resolutionMinutes: 2880 },
    high: { firstResponseMinutes: 60, resolutionMinutes: 480 },
    critical: { firstResponseMinutes: 15, resolutionMinutes: 240 },
  },
};

// ---- Current User (for demo) ----
export const mockCurrentUser: User = mockUsers[0]; // Sarah Chen - Company Admin
