/**
 * ============================================
 * ASSETSPHERE — ROLE HIERARCHY & TEMPLATES
 * ============================================
 *
 * Defines the 4 system roles, their inheritance chain,
 * default permission sets, and hierarchy utilities.
 *
 * Inheritance order:
 *   Platform Admin → Company Admin → Asset Manager → Employee
 *
 * Each role only lists its OWN permissions (non-inherited).
 * Inherited permissions are resolved at runtime by resolve-access.ts.
 */

import { PERMISSIONS, type Permission } from "./permissions";

// ---- System Role Type ----

export type SystemRole = "platform_admin" | "company_admin" | "asset_manager" | "employee";

export const SYSTEM_ROLES: SystemRole[] = [
  "platform_admin",
  "company_admin",
  "asset_manager",
  "employee",
];

export const ROLE_LABELS: Record<SystemRole, string> = {
  platform_admin: "Platform Administrator",
  company_admin: "Company Administrator",
  asset_manager: "Asset Manager",
  employee: "Employee",
};

// ---- Hierarchy Definition ----

/**
 * Each role's direct parent(s) in the inheritance chain.
 * A role inherits ALL permissions from its parents (recursively).
 */
export const ROLE_HIERARCHY: Record<SystemRole, SystemRole[]> = {
  platform_admin: ["company_admin"],
  company_admin: ["asset_manager"],
  asset_manager: ["employee"],
  employee: [],
};

/**
 * Numeric level for quick comparison.
 * Higher number = more privileged.
 */
const ROLE_LEVELS: Record<SystemRole, number> = {
  employee: 0,
  asset_manager: 1,
  company_admin: 2,
  platform_admin: 3,
};

export function getRoleLevel(role: SystemRole): number {
  return ROLE_LEVELS[role];
}

export function isRoleAbove(a: SystemRole, b: SystemRole): boolean {
  return ROLE_LEVELS[a] > ROLE_LEVELS[b];
}

export function isRoleAtLeast(a: SystemRole, minimum: SystemRole): boolean {
  return ROLE_LEVELS[a] >= ROLE_LEVELS[minimum];
}

/**
 * Can `assignerRole` assign or manage `targetRole`?
 * A user cannot assign a role equal to or above their own.
 * Exception: platform_admin can manage company_admin.
 */
export function canAssignRole(assignerRole: SystemRole, targetRole: SystemRole): boolean {
  return ROLE_LEVELS[assignerRole] > ROLE_LEVELS[targetRole];
}

// ---- Default Permissions Per Role (OWN only, not inherited) ----

/**
 * Permissions that each role receives by DEFAULT (before inheritance).
 * These represent the role's own grants — NOT what they inherit.
 * The full effective set is computed by resolve-access.ts.
 */
export const DEFAULT_ROLE_PERMISSIONS: Record<SystemRole, Permission[]> = {
  // ── Employee ──────────────────────────────────────────────────────────
  // Base-level access: view assets, create borrow/tickets, chat, rate
  employee: [
    PERMISSIONS.ASSETS_VIEW,
    PERMISSIONS.BORROW_VIEW,
    PERMISSIONS.BORROW_CREATE,
    PERMISSIONS.RESERVATIONS_VIEW,
    PERMISSIONS.RESERVATIONS_CREATE,
    PERMISSIONS.TICKETS_VIEW_OWN,
    PERMISSIONS.TICKETS_CREATE,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.CHAT_SEND,
    PERMISSIONS.RATINGS_SUBMIT,
  ],

  // ── Asset Manager ─────────────────────────────────────────────────────
  // Manages assets, borrows, maintenance, tickets assigned to them
  asset_manager: [
    PERMISSIONS.ASSETS_CREATE,
    PERMISSIONS.ASSETS_EDIT,
    PERMISSIONS.ASSETS_ASSIGN,
    PERMISSIONS.BORROW_APPROVE,
    PERMISSIONS.BORROW_REJECT,
    PERMISSIONS.RESERVATIONS_APPROVE,
    PERMISSIONS.RESERVATIONS_REJECT,
    PERMISSIONS.TICKETS_VIEW,
    PERMISSIONS.TICKETS_ASSIGN,
    PERMISSIONS.TICKETS_RESOLVE,
    PERMISSIONS.TICKETS_ESCALATE,
    PERMISSIONS.TICKETS_VIEW_SLA,
    PERMISSIONS.MAINTENANCE_VIEW,
    PERMISSIONS.MAINTENANCE_CREATE,
    PERMISSIONS.MAINTENANCE_MANAGE,
    PERMISSIONS.MAINTENANCE_COMPLETE,
    PERMISSIONS.REPORTS_VIEW,
    PERMISSIONS.CHAT_INTERNAL_NOTE,
    PERMISSIONS.CHAT_UPLOAD_ATTACHMENT,
    PERMISSIONS.RATINGS_VIEW,
  ],

  // ── Company Admin ─────────────────────────────────────────────────────
  // Full company control: users, departments, settings, audit, all reports
  company_admin: [
    PERMISSIONS.ASSETS_DELETE,
    PERMISSIONS.ASSETS_RETIRE,
    PERMISSIONS.TICKETS_CLOSE,
    PERMISSIONS.TICKETS_REOPEN,
    PERMISSIONS.REPORTS_EXPORT,
    PERMISSIONS.REPORTS_VIEW_FINANCIAL,
    PERMISSIONS.REPORTS_VIEW_PERFORMANCE,
    PERMISSIONS.REPORTS_VIEW_TEAM,
    PERMISSIONS.REPORTS_VIEW_DEPARTMENT,
    PERMISSIONS.REPORTS_VIEW_SLA,
    PERMISSIONS.USERS_VIEW,
    PERMISSIONS.USERS_CREATE,
    PERMISSIONS.USERS_MANAGE,
    PERMISSIONS.USERS_DELETE,
    PERMISSIONS.DEPARTMENTS_VIEW,
    PERMISSIONS.DEPARTMENTS_CREATE,
    PERMISSIONS.DEPARTMENTS_MANAGE,
    PERMISSIONS.DEPARTMENTS_DELETE,
    PERMISSIONS.SETTINGS_VIEW,
    PERMISSIONS.SETTINGS_MANAGE,
    PERMISSIONS.NOTIFICATIONS_MANAGE,
    PERMISSIONS.AUDIT_VIEW,
    PERMISSIONS.AUDIT_EXPORT,
    PERMISSIONS.CHAT_VIEW_ALL,
    PERMISSIONS.RATINGS_HIDE,
  ],

  // ── Platform Admin ────────────────────────────────────────────────────
  // Inherits everything from company_admin. No extra permission strings needed;
  // platform-level access (cross-company, impersonation) is handled by
  // role-level checks in resolve-access.ts, not individual permissions.
  platform_admin: [],
};

// ---- Role Template Interface ----

export interface RoleTemplate {
  id: string;
  role: SystemRole;
  name: string;
  description: string;
  /** Permissions directly assigned to this template (non-inherited) */
  permissions: Permission[];
  /** Roles this template inherits from */
  inheritsFrom: SystemRole[];
  /** System templates cannot be deleted or have their base permissions changed */
  isSystem: boolean;
  /** If set, this template belongs to a specific company (custom role) */
  companyId?: string;
  /** For custom roles: the base system role this was derived from */
  baseRole?: SystemRole;
}

/** The 4 immutable system role templates */
export const SYSTEM_ROLE_TEMPLATES: RoleTemplate[] = [
  {
    id: "role-tpl-employee",
    role: "employee",
    name: "Employee",
    description: "Standard employee with basic asset viewing, borrowing, and ticket creation",
    permissions: DEFAULT_ROLE_PERMISSIONS.employee,
    inheritsFrom: [],
    isSystem: true,
  },
  {
    id: "role-tpl-asset-manager",
    role: "asset_manager",
    name: "Asset Manager",
    description: "Manages assets, approves borrow requests, handles maintenance and assigned tickets",
    permissions: DEFAULT_ROLE_PERMISSIONS.asset_manager,
    inheritsFrom: ["employee"],
    isSystem: true,
  },
  {
    id: "role-tpl-company-admin",
    role: "company_admin",
    name: "Company Administrator",
    description: "Full company control including users, departments, settings, reports, and audit",
    permissions: DEFAULT_ROLE_PERMISSIONS.company_admin,
    inheritsFrom: ["asset_manager"],
    isSystem: true,
  },
  {
    id: "role-tpl-platform-admin",
    role: "platform_admin",
    name: "Platform Administrator",
    description: "Cross-company platform access with impersonation and global management",
    permissions: DEFAULT_ROLE_PERMISSIONS.platform_admin,
    inheritsFrom: ["company_admin"],
    isSystem: true,
  },
];

/**
 * Lookup a system role template by role name.
 */
export function getSystemRoleTemplate(role: SystemRole): RoleTemplate {
  const template = SYSTEM_ROLE_TEMPLATES.find((t) => t.role === role);
  if (!template) {
    throw new Error(`No system role template for: ${role}`);
  }
  return template;
}

/**
 * Walk the full inheritance chain for a role and return all ancestor roles (not including self).
 * E.g., company_admin → [asset_manager, employee]
 */
export function getInheritanceChain(role: SystemRole): SystemRole[] {
  const chain: SystemRole[] = [];
  const visited = new Set<SystemRole>();
  const queue = [...ROLE_HIERARCHY[role]];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);
    chain.push(current);
    queue.push(...ROLE_HIERARCHY[current]);
  }

  return chain;
}
