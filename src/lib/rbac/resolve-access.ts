/**
 * ============================================
 * ASSETSPHERE — EFFECTIVE ACCESS RESOLVER
 * ============================================
 *
 * Computes the final effective access for a user by applying:
 *
 *   Inherited Permissions (from role hierarchy)
 *   + Additional Permissions (per-user grants)
 *   − Explicit Restrictions (per-user restrictions)
 *   constrained by:
 *     Company Isolation
 *     × Department Restrictions
 *     × Record Ownership
 *   = Effective Access
 *
 * This module is pure functions with zero side effects.
 * It can be used identically on frontend and future backend.
 */

import type { Permission } from "./permissions";
import {
  type SystemRole,
  type RoleTemplate,
  DEFAULT_ROLE_PERMISSIONS,
  ROLE_HIERARCHY,
  getInheritanceChain,
  getRoleLevel,
} from "./roles";

// ---- Interfaces ----

export interface UserPermissionOverride {
  userId: string;
  grantedPermissions: Permission[];
  restrictedPermissions: Permission[];
  grantedBy: string;
  grantedAt: string;
}

export interface DepartmentRestriction {
  userId: string;
  /** IDs of departments this user is restricted to. Empty = no restriction. */
  departmentIds: string[];
  /** If true, user can see across all departments (overrides departmentIds) */
  crossDepartment: boolean;
}

export interface EffectiveAccess {
  /** The computed set of permission strings this user holds */
  permissions: Set<Permission>;
  /** The user's system role */
  role: SystemRole;
  /** Company ID the user belongs to (null for platform_admin without impersonation) */
  companyId: string | null;
  /** Department IDs the user can see. "all" means no department restriction. */
  departmentScope: string[] | "all";
  /** Whether this user can only see their own records (employee baseline) */
  isOwnerOnly: boolean;
  /** If platform admin is impersonating, the impersonated company ID */
  impersonatingCompanyId?: string | null;
}

export interface AccessResolutionInput {
  userId: string;
  role: SystemRole;
  companyId: string | null;
  /** Custom role template (if using a company-defined role) */
  customRoleTemplate?: RoleTemplate;
  /** Per-user permission overrides */
  overrides?: UserPermissionOverride | null;
  /** Department restrictions */
  departmentRestrictions?: DepartmentRestriction | null;
  /** If platform admin is impersonating */
  impersonatingCompanyId?: string | null;
}

// ---- Core Resolution ----

/**
 * Collects all permissions from a role's hierarchy (inherited + own).
 * Walks up the inheritance chain and unions all default permission sets.
 */
export function getInheritedPermissions(role: SystemRole): Set<Permission> {
  const allPermissions = new Set<Permission>();

  // Add own default permissions
  for (const p of DEFAULT_ROLE_PERMISSIONS[role]) {
    allPermissions.add(p);
  }

  // Walk inheritance chain and add ancestor permissions
  const ancestors = getInheritanceChain(role);
  for (const ancestor of ancestors) {
    for (const p of DEFAULT_ROLE_PERMISSIONS[ancestor]) {
      allPermissions.add(p);
    }
  }

  return allPermissions;
}

/**
 * Resolve the full effective access for a user.
 *
 * Formula:
 *   InheritedPermissions + AdditionalGrants - ExplicitRestrictions
 *   constrained by CompanyIsolation × DepartmentRestrictions × Ownership
 */
export function resolveEffectiveAccess(input: AccessResolutionInput): EffectiveAccess {
  const {
    userId,
    role,
    companyId,
    customRoleTemplate,
    overrides,
    departmentRestrictions,
    impersonatingCompanyId,
  } = input;

  // Step 1: Start with inherited permissions from the system role
  const permissions = getInheritedPermissions(role);

  // Step 2: If using a custom role template, add its extra permissions
  if (customRoleTemplate) {
    for (const p of customRoleTemplate.permissions) {
      permissions.add(p);
    }
    // Also inherit from the custom template's base role chain
    for (const inheritedRole of customRoleTemplate.inheritsFrom) {
      const inherited = getInheritedPermissions(inheritedRole);
      for (const p of inherited) {
        permissions.add(p);
      }
    }
  }

  // Step 3: Apply per-user grants (additive)
  if (overrides) {
    for (const p of overrides.grantedPermissions) {
      permissions.add(p);
    }
  }

  // Step 4: Apply per-user restrictions (subtractive)
  if (overrides) {
    for (const p of overrides.restrictedPermissions) {
      permissions.delete(p);
    }
  }

  // Step 5: Determine department scope
  let departmentScope: string[] | "all" = "all";
  if (departmentRestrictions && !departmentRestrictions.crossDepartment && departmentRestrictions.departmentIds.length > 0) {
    departmentScope = departmentRestrictions.departmentIds;
  }

  // Step 6: Determine ownership mode
  // Employees without tickets.view only see their own records
  const isOwnerOnly = role === "employee" && !permissions.has("tickets.view" as Permission);

  return {
    permissions,
    role,
    companyId,
    departmentScope,
    isOwnerOnly,
    impersonatingCompanyId: impersonatingCompanyId ?? null,
  };
}

// ---- Permission Check Utilities ----

/** Check if a user has a specific permission */
export function hasPermission(access: EffectiveAccess, permission: Permission): boolean {
  return access.permissions.has(permission);
}

/** Check if a user has ANY of the given permissions */
export function hasAnyPermission(access: EffectiveAccess, permissions: Permission[]): boolean {
  return permissions.some((p) => access.permissions.has(p));
}

/** Check if a user has ALL of the given permissions */
export function hasAllPermissions(access: EffectiveAccess, permissions: Permission[]): boolean {
  return permissions.every((p) => access.permissions.has(p));
}

// ---- Record-Level Access Checks ----

interface RecordContext {
  companyId: string;
  departmentId?: string | null;
  /** The user who owns/created this record */
  ownerId?: string | null;
}

/**
 * Check if a user can access a specific record, considering:
 * - Company isolation (immutable, cannot be overridden)
 * - Department restrictions
 * - Record ownership
 */
export function canAccessRecord(
  access: EffectiveAccess,
  record: RecordContext,
  currentUserId: string,
): boolean {
  // ── Immutable Rule: Company Isolation ──
  // Platform admins with impersonation bypass company check for the impersonated company
  if (access.role === "platform_admin") {
    // Platform admin can access any company, or only the impersonated one
    if (access.impersonatingCompanyId && record.companyId !== access.impersonatingCompanyId) {
      return false;
    }
    // No impersonation active: platform admin sees all
    return true;
  }

  // Non-platform users MUST match company
  if (access.companyId !== record.companyId) {
    return false;
  }

  // ── Department Restriction ──
  if (access.departmentScope !== "all" && record.departmentId) {
    if (!access.departmentScope.includes(record.departmentId)) {
      return false;
    }
  }

  // ── Ownership Check ──
  if (access.isOwnerOnly && record.ownerId) {
    if (record.ownerId !== currentUserId) {
      return false;
    }
  }

  return true;
}

/** Check if a user can access data for a specific company */
export function canAccessCompany(access: EffectiveAccess, companyId: string): boolean {
  if (access.role === "platform_admin") {
    if (access.impersonatingCompanyId) {
      return companyId === access.impersonatingCompanyId;
    }
    return true; // Platform admin without impersonation sees all
  }
  return access.companyId === companyId;
}

/**
 * Validate that a user can assign a specific permission to another user.
 * Rule: "Users cannot assign permissions they do not possess."
 */
export function canAssignPermission(
  assignerAccess: EffectiveAccess,
  permission: Permission,
): boolean {
  return assignerAccess.permissions.has(permission);
}

/**
 * Filter an array of records based on effective access (company + department + ownership).
 * This is the primary list-level filtering function used by all dashboard pages.
 */
export function filterRecordsByAccess<T extends RecordContext>(
  access: EffectiveAccess,
  records: T[],
  currentUserId: string,
): T[] {
  return records.filter((record) => canAccessRecord(access, record, currentUserId));
}
