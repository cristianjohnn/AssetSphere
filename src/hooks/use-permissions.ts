import { useMemo } from "react";
import { useAuthStore } from "@/stores/auth-store";
import type { Permission } from "@/lib/rbac/permissions";
import type { SystemRole } from "@/lib/rbac/roles";
import { hasPermission, hasAnyPermission, hasAllPermissions, canAccessRecord, isRoleAtLeast } from "@/lib/rbac";
import type { EffectiveAccess } from "@/lib/rbac/resolve-access";

export function usePermissions() {
  const { user, effectiveAccess } = useAuthStore();

  return useMemo(() => {
    // If no access resolved yet, return safe defaults
    const safeAccess: EffectiveAccess = effectiveAccess || {
      permissions: new Set(),
      role: "employee",
      companyId: null,
      departmentScope: [],
      isOwnerOnly: true,
      impersonatingCompanyId: null,
    };

    return {
      effectiveAccess: safeAccess,
      can: (permission: Permission) => hasPermission(safeAccess, permission),
      canAny: (permissions: Permission[]) => hasAnyPermission(safeAccess, permissions),
      canAll: (permissions: Permission[]) => hasAllPermissions(safeAccess, permissions),
      canAccessRecord: (record: { companyId: string; departmentId?: string; ownerId?: string }) => 
        canAccessRecord(safeAccess, record, user?.id || ""),
      role: safeAccess.role,
      isAtLeast: (role: SystemRole) => isRoleAtLeast(safeAccess.role, role),
      departmentScope: safeAccess.departmentScope,
    };
  }, [user?.id, effectiveAccess]);
}
