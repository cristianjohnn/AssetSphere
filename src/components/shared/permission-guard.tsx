"use client";

import { usePermissions } from "@/hooks/use-permissions";
import type { Permission } from "@/lib/rbac/permissions";
import type { SystemRole } from "@/lib/rbac/roles";

interface PermissionGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  require?: Permission;
  requireAny?: Permission[];
  requireAll?: Permission[];
  requireRole?: SystemRole;
  requireAtLeastRole?: SystemRole;
}

export function PermissionGuard({
  children,
  fallback = null,
  require,
  requireAny,
  requireAll,
  requireRole,
  requireAtLeastRole,
}: PermissionGuardProps) {
  const { can, canAny, canAll, role, isAtLeast } = usePermissions();

  let isAllowed = true;

  if (require && !can(require)) isAllowed = false;
  if (requireAny && !canAny(requireAny)) isAllowed = false;
  if (requireAll && !canAll(requireAll)) isAllowed = false;
  if (requireRole && role !== requireRole) isAllowed = false;
  if (requireAtLeastRole && !isAtLeast(requireAtLeastRole)) isAllowed = false;

  return isAllowed ? <>{children}</> : <>{fallback}</>;
}
