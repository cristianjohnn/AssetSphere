/**
 * ============================================
 * ASSETSPHERE — PERMISSION REGISTRY (LOCKED)
 * ============================================
 *
 * This file is the SINGLE SOURCE OF TRUTH for all permission strings in the system.
 * Once deployed, permission strings become part of the public API contract.
 *
 * DO NOT rename, remove, or restructure permissions after implementation.
 * New permissions may be ADDED at the end of each category.
 *
 * These same strings will be used by:
 *  - Role templates (default permissions per role)
 *  - Frontend permission guards (<PermissionGuard>)
 *  - Sidebar navigation visibility
 *  - Department restriction enforcement
 *  - Ticket workflow guards
 *  - Audit logging action categorization
 *  - Future backend authorization middleware
 *  - Future database RLS policies
 */

// ---- Permission String Type ----

export const PERMISSIONS = {
  // ── Asset Management ──────────────────────────────────────────────────
  ASSETS_VIEW:           "assets.view",
  ASSETS_CREATE:         "assets.create",
  ASSETS_EDIT:           "assets.edit",
  ASSETS_DELETE:         "assets.delete",
  ASSETS_ASSIGN:         "assets.assign",
  ASSETS_RETIRE:         "assets.retire",

  // ── Borrowing ─────────────────────────────────────────────────────────
  BORROW_VIEW:           "borrow.view",
  BORROW_CREATE:         "borrow.create",
  BORROW_APPROVE:        "borrow.approve",
  BORROW_REJECT:         "borrow.reject",

  // ── Reservations ──────────────────────────────────────────────────────
  RESERVATIONS_VIEW:     "reservations.view",
  RESERVATIONS_CREATE:   "reservations.create",
  RESERVATIONS_APPROVE:  "reservations.approve",
  RESERVATIONS_REJECT:   "reservations.reject",

  // ── Tickets & Support ─────────────────────────────────────────────────
  TICKETS_VIEW_OWN:      "tickets.view_own",
  TICKETS_VIEW:          "tickets.view",
  TICKETS_CREATE:        "tickets.create",
  TICKETS_ASSIGN:        "tickets.assign",
  TICKETS_RESOLVE:       "tickets.resolve",
  TICKETS_CLOSE:         "tickets.close",
  TICKETS_REOPEN:        "tickets.reopen",
  TICKETS_ESCALATE:      "tickets.escalate",
  TICKETS_VIEW_SLA:      "tickets.view_sla_metrics",

  // ── Maintenance ───────────────────────────────────────────────────────
  MAINTENANCE_VIEW:      "maintenance.view",
  MAINTENANCE_CREATE:    "maintenance.create",
  MAINTENANCE_MANAGE:    "maintenance.manage",
  MAINTENANCE_COMPLETE:  "maintenance.complete",

  // ── Reports & Analytics ───────────────────────────────────────────────
  REPORTS_VIEW:          "reports.view",
  REPORTS_EXPORT:        "reports.export",
  REPORTS_VIEW_FINANCIAL:"reports.view_financial",
  REPORTS_VIEW_PERFORMANCE: "reports.view_performance",
  REPORTS_VIEW_TEAM:     "reports.view_team",
  REPORTS_VIEW_DEPARTMENT: "reports.view_department",
  REPORTS_VIEW_SLA:      "reports.view_sla",

  // ── User Management ──────────────────────────────────────────────────
  USERS_VIEW:            "users.view",
  USERS_CREATE:          "users.create",
  USERS_MANAGE:          "users.manage",
  USERS_DELETE:          "users.delete",

  // ── Department Management ─────────────────────────────────────────────
  DEPARTMENTS_VIEW:      "departments.view",
  DEPARTMENTS_CREATE:    "departments.create",
  DEPARTMENTS_MANAGE:    "departments.manage",
  DEPARTMENTS_DELETE:    "departments.delete",

  // ── Settings ──────────────────────────────────────────────────────────
  SETTINGS_VIEW:         "settings.view",
  SETTINGS_MANAGE:       "settings.manage",

  // ── Notifications ─────────────────────────────────────────────────────
  NOTIFICATIONS_VIEW:    "notifications.view",
  NOTIFICATIONS_MANAGE:  "notifications.manage",

  // ── Audit ─────────────────────────────────────────────────────────────
  AUDIT_VIEW:            "audit.view",
  AUDIT_EXPORT:          "audit.export",

  // ── Chat & Communication ──────────────────────────────────────────────
  CHAT_SEND:             "chat.send",
  CHAT_INTERNAL_NOTE:    "chat.internal_note",
  CHAT_VIEW_ALL:         "chat.view_all",
  CHAT_UPLOAD_ATTACHMENT:"chat.upload_attachment",

  // ── Ratings & Feedback ────────────────────────────────────────────────
  RATINGS_SUBMIT:        "ratings.submit",
  RATINGS_VIEW:          "ratings.view",
  RATINGS_HIDE:          "ratings.hide",
} as const;

/** Union type of all valid permission strings */
export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

/** All permission strings as an array — for iteration, validation, and UI rendering */
export const ALL_PERMISSIONS: Permission[] = Object.values(PERMISSIONS);

// ---- Permission Categories (for admin UI) ----

export interface PermissionCategory {
  id: string;
  label: string;
  description: string;
  permissions: Permission[];
}

export const PERMISSION_CATEGORIES: PermissionCategory[] = [
  {
    id: "assets",
    label: "Asset Management",
    description: "Control asset inventory operations",
    permissions: [
      PERMISSIONS.ASSETS_VIEW,
      PERMISSIONS.ASSETS_CREATE,
      PERMISSIONS.ASSETS_EDIT,
      PERMISSIONS.ASSETS_DELETE,
      PERMISSIONS.ASSETS_ASSIGN,
      PERMISSIONS.ASSETS_RETIRE,
    ],
  },
  {
    id: "borrow",
    label: "Borrowing",
    description: "Manage borrow requests and approvals",
    permissions: [
      PERMISSIONS.BORROW_VIEW,
      PERMISSIONS.BORROW_CREATE,
      PERMISSIONS.BORROW_APPROVE,
      PERMISSIONS.BORROW_REJECT,
    ],
  },
  {
    id: "reservations",
    label: "Reservations",
    description: "Manage asset reservations",
    permissions: [
      PERMISSIONS.RESERVATIONS_VIEW,
      PERMISSIONS.RESERVATIONS_CREATE,
      PERMISSIONS.RESERVATIONS_APPROVE,
      PERMISSIONS.RESERVATIONS_REJECT,
    ],
  },
  {
    id: "tickets",
    label: "Tickets & Support",
    description: "Handle support tickets and SLA tracking",
    permissions: [
      PERMISSIONS.TICKETS_VIEW_OWN,
      PERMISSIONS.TICKETS_VIEW,
      PERMISSIONS.TICKETS_CREATE,
      PERMISSIONS.TICKETS_ASSIGN,
      PERMISSIONS.TICKETS_RESOLVE,
      PERMISSIONS.TICKETS_CLOSE,
      PERMISSIONS.TICKETS_REOPEN,
      PERMISSIONS.TICKETS_ESCALATE,
      PERMISSIONS.TICKETS_VIEW_SLA,
    ],
  },
  {
    id: "maintenance",
    label: "Maintenance",
    description: "Schedule and track maintenance activities",
    permissions: [
      PERMISSIONS.MAINTENANCE_VIEW,
      PERMISSIONS.MAINTENANCE_CREATE,
      PERMISSIONS.MAINTENANCE_MANAGE,
      PERMISSIONS.MAINTENANCE_COMPLETE,
    ],
  },
  {
    id: "reports",
    label: "Reports & Analytics",
    description: "Access reports and export data",
    permissions: [
      PERMISSIONS.REPORTS_VIEW,
      PERMISSIONS.REPORTS_EXPORT,
      PERMISSIONS.REPORTS_VIEW_FINANCIAL,
      PERMISSIONS.REPORTS_VIEW_PERFORMANCE,
      PERMISSIONS.REPORTS_VIEW_TEAM,
      PERMISSIONS.REPORTS_VIEW_DEPARTMENT,
      PERMISSIONS.REPORTS_VIEW_SLA,
    ],
  },
  {
    id: "users",
    label: "User Management",
    description: "Manage user accounts and roles",
    permissions: [
      PERMISSIONS.USERS_VIEW,
      PERMISSIONS.USERS_CREATE,
      PERMISSIONS.USERS_MANAGE,
      PERMISSIONS.USERS_DELETE,
    ],
  },
  {
    id: "departments",
    label: "Department Management",
    description: "Manage organizational departments",
    permissions: [
      PERMISSIONS.DEPARTMENTS_VIEW,
      PERMISSIONS.DEPARTMENTS_CREATE,
      PERMISSIONS.DEPARTMENTS_MANAGE,
      PERMISSIONS.DEPARTMENTS_DELETE,
    ],
  },
  {
    id: "settings",
    label: "Settings",
    description: "Configure system and company settings",
    permissions: [
      PERMISSIONS.SETTINGS_VIEW,
      PERMISSIONS.SETTINGS_MANAGE,
    ],
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Manage notification preferences",
    permissions: [
      PERMISSIONS.NOTIFICATIONS_VIEW,
      PERMISSIONS.NOTIFICATIONS_MANAGE,
    ],
  },
  {
    id: "audit",
    label: "Audit",
    description: "View and export audit logs",
    permissions: [
      PERMISSIONS.AUDIT_VIEW,
      PERMISSIONS.AUDIT_EXPORT,
    ],
  },
  {
    id: "chat",
    label: "Chat & Communication",
    description: "Ticket conversations and messaging",
    permissions: [
      PERMISSIONS.CHAT_SEND,
      PERMISSIONS.CHAT_INTERNAL_NOTE,
      PERMISSIONS.CHAT_VIEW_ALL,
      PERMISSIONS.CHAT_UPLOAD_ATTACHMENT,
    ],
  },
  {
    id: "ratings",
    label: "Ratings & Feedback",
    description: "Submit and manage ticket ratings",
    permissions: [
      PERMISSIONS.RATINGS_SUBMIT,
      PERMISSIONS.RATINGS_VIEW,
      PERMISSIONS.RATINGS_HIDE,
    ],
  },
];

// ---- Permission Descriptions (for admin UI tooltips) ----

export const PERMISSION_DESCRIPTIONS: Record<Permission, string> = {
  // Assets
  [PERMISSIONS.ASSETS_VIEW]:            "View assets in inventory",
  [PERMISSIONS.ASSETS_CREATE]:          "Add new assets to inventory",
  [PERMISSIONS.ASSETS_EDIT]:            "Modify existing asset details",
  [PERMISSIONS.ASSETS_DELETE]:          "Permanently delete assets",
  [PERMISSIONS.ASSETS_ASSIGN]:          "Assign assets to users",
  [PERMISSIONS.ASSETS_RETIRE]:          "Mark assets as retired",

  // Borrowing
  [PERMISSIONS.BORROW_VIEW]:            "View borrow requests",
  [PERMISSIONS.BORROW_CREATE]:          "Submit borrow requests",
  [PERMISSIONS.BORROW_APPROVE]:         "Approve borrow requests",
  [PERMISSIONS.BORROW_REJECT]:          "Reject borrow requests",

  // Reservations
  [PERMISSIONS.RESERVATIONS_VIEW]:      "View asset reservations",
  [PERMISSIONS.RESERVATIONS_CREATE]:    "Create asset reservations",
  [PERMISSIONS.RESERVATIONS_APPROVE]:   "Approve asset reservations",
  [PERMISSIONS.RESERVATIONS_REJECT]:    "Reject asset reservations",

  // Tickets
  [PERMISSIONS.TICKETS_VIEW_OWN]:       "View own submitted tickets",
  [PERMISSIONS.TICKETS_VIEW]:           "View all accessible tickets",
  [PERMISSIONS.TICKETS_CREATE]:         "Create new support tickets",
  [PERMISSIONS.TICKETS_ASSIGN]:         "Assign tickets to resolvers",
  [PERMISSIONS.TICKETS_RESOLVE]:        "Mark tickets as resolved",
  [PERMISSIONS.TICKETS_CLOSE]:          "Close resolved tickets",
  [PERMISSIONS.TICKETS_REOPEN]:         "Reopen closed tickets",
  [PERMISSIONS.TICKETS_ESCALATE]:       "Escalate tickets to higher roles",
  [PERMISSIONS.TICKETS_VIEW_SLA]:       "View SLA metrics and deadlines",

  // Maintenance
  [PERMISSIONS.MAINTENANCE_VIEW]:       "View maintenance schedules",
  [PERMISSIONS.MAINTENANCE_CREATE]:     "Create maintenance records",
  [PERMISSIONS.MAINTENANCE_MANAGE]:     "Manage maintenance schedules",
  [PERMISSIONS.MAINTENANCE_COMPLETE]:   "Mark maintenance as completed",

  // Reports
  [PERMISSIONS.REPORTS_VIEW]:           "View reports and analytics",
  [PERMISSIONS.REPORTS_EXPORT]:         "Export reports to PDF/CSV/Excel",
  [PERMISSIONS.REPORTS_VIEW_FINANCIAL]: "View financial and cost reports",
  [PERMISSIONS.REPORTS_VIEW_PERFORMANCE]: "View individual performance metrics",
  [PERMISSIONS.REPORTS_VIEW_TEAM]:      "View team performance metrics",
  [PERMISSIONS.REPORTS_VIEW_DEPARTMENT]: "View department performance metrics",
  [PERMISSIONS.REPORTS_VIEW_SLA]:       "View SLA compliance reports",

  // Users
  [PERMISSIONS.USERS_VIEW]:             "View user accounts",
  [PERMISSIONS.USERS_CREATE]:           "Create new user accounts",
  [PERMISSIONS.USERS_MANAGE]:           "Manage user roles and permissions",
  [PERMISSIONS.USERS_DELETE]:           "Deactivate or delete user accounts",

  // Departments
  [PERMISSIONS.DEPARTMENTS_VIEW]:       "View departments",
  [PERMISSIONS.DEPARTMENTS_CREATE]:     "Create new departments",
  [PERMISSIONS.DEPARTMENTS_MANAGE]:     "Manage department settings",
  [PERMISSIONS.DEPARTMENTS_DELETE]:     "Delete departments",

  // Settings
  [PERMISSIONS.SETTINGS_VIEW]:          "View system settings",
  [PERMISSIONS.SETTINGS_MANAGE]:        "Modify system and company settings",

  // Notifications
  [PERMISSIONS.NOTIFICATIONS_VIEW]:     "View notifications",
  [PERMISSIONS.NOTIFICATIONS_MANAGE]:   "Manage notification preferences and rules",

  // Audit
  [PERMISSIONS.AUDIT_VIEW]:             "View audit logs",
  [PERMISSIONS.AUDIT_EXPORT]:           "Export audit logs",

  // Chat
  [PERMISSIONS.CHAT_SEND]:              "Send messages in ticket conversations",
  [PERMISSIONS.CHAT_INTERNAL_NOTE]:     "Create internal notes (hidden from employees)",
  [PERMISSIONS.CHAT_VIEW_ALL]:          "View all ticket conversations in company",
  [PERMISSIONS.CHAT_UPLOAD_ATTACHMENT]: "Upload file attachments in conversations",

  // Ratings
  [PERMISSIONS.RATINGS_SUBMIT]:         "Submit ratings on resolved tickets",
  [PERMISSIONS.RATINGS_VIEW]:           "View ticket ratings and feedback",
  [PERMISSIONS.RATINGS_HIDE]:           "Hide inappropriate ratings (admin)",
};

// ---- Validation Utility ----

/** Type guard: checks if a string is a valid Permission */
export function isValidPermission(value: string): value is Permission {
  return ALL_PERMISSIONS.includes(value as Permission);
}
