/**
 * ASSETSPHERE — RBAC Module Barrel Export
 */

// Permission registry (locked contract)
export { PERMISSIONS, ALL_PERMISSIONS, PERMISSION_CATEGORIES, PERMISSION_DESCRIPTIONS, isValidPermission } from "./permissions";
export type { Permission, PermissionCategory } from "./permissions";

// Role hierarchy & templates
export {
  SYSTEM_ROLES, ROLE_LABELS, ROLE_HIERARCHY,
  SYSTEM_ROLE_TEMPLATES, DEFAULT_ROLE_PERMISSIONS,
  getRoleLevel, isRoleAbove, isRoleAtLeast, canAssignRole,
  getSystemRoleTemplate, getInheritanceChain,
} from "./roles";
export type { SystemRole, RoleTemplate } from "./roles";

// Access resolution engine
export {
  resolveEffectiveAccess, getInheritedPermissions,
  hasPermission, hasAnyPermission, hasAllPermissions,
  canAccessRecord, canAccessCompany, canAssignPermission,
  filterRecordsByAccess,
} from "./resolve-access";
export type {
  UserPermissionOverride, DepartmentRestriction,
  EffectiveAccess, AccessResolutionInput,
} from "./resolve-access";
