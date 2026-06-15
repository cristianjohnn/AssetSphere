import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RoleTemplate } from "@/lib/rbac/roles";
import type { UserPermissionOverride, DepartmentRestriction } from "@/lib/rbac/resolve-access";
import { mockRoleTemplates, mockUserPermissionOverrides, mockDepartmentRestrictions, mockCustomRole } from "@/lib/mock-data";
import type { Permission } from "@/lib/rbac/permissions";

interface PermissionsStore {
  roleTemplates: RoleTemplate[];
  customRoles: RoleTemplate[];
  permissionOverrides: UserPermissionOverride[];
  departmentRestrictions: DepartmentRestriction[];

  createCustomRole: (role: RoleTemplate) => void;
  updateCustomRole: (id: string, updates: Partial<RoleTemplate>) => void;
  deleteCustomRole: (id: string) => void;
  
  grantPermission: (userId: string, permission: Permission, grantedBy: string) => void;
  revokePermission: (userId: string, permission: Permission) => void;
  
  setDepartmentRestriction: (userId: string, departmentIds: string[], crossDepartment: boolean) => void;
}

export const usePermissionsStore = create<PermissionsStore>()(
  persist(
    (set, get) => ({
      roleTemplates: [...mockRoleTemplates],
      customRoles: [mockCustomRole],
      permissionOverrides: [...mockUserPermissionOverrides],
      departmentRestrictions: [...mockDepartmentRestrictions],

      createCustomRole: (role) => 
        set((state) => ({ customRoles: [...state.customRoles, role] })),
      
      updateCustomRole: (id, updates) => 
        set((state) => ({
          customRoles: state.customRoles.map((r) => r.id === id ? { ...r, ...updates } : r)
        })),
      
      deleteCustomRole: (id) => 
        set((state) => ({
          customRoles: state.customRoles.filter((r) => r.id !== id)
        })),

      grantPermission: (userId, permission, grantedBy) =>
        set((state) => {
          const overrides = [...state.permissionOverrides];
          const index = overrides.findIndex((o) => o.userId === userId);
          if (index >= 0) {
            const current = overrides[index];
            if (!current.grantedPermissions.includes(permission)) {
              overrides[index] = {
                ...current,
                grantedPermissions: [...current.grantedPermissions, permission],
                restrictedPermissions: current.restrictedPermissions.filter(p => p !== permission)
              };
            }
          } else {
            overrides.push({
              userId,
              grantedPermissions: [permission],
              restrictedPermissions: [],
              grantedBy,
              grantedAt: new Date().toISOString()
            });
          }
          return { permissionOverrides: overrides };
        }),

      revokePermission: (userId, permission) =>
        set((state) => {
          const overrides = [...state.permissionOverrides];
          const index = overrides.findIndex((o) => o.userId === userId);
          if (index >= 0) {
            const current = overrides[index];
            if (!current.restrictedPermissions.includes(permission)) {
              overrides[index] = {
                ...current,
                restrictedPermissions: [...current.restrictedPermissions, permission],
                grantedPermissions: current.grantedPermissions.filter(p => p !== permission)
              };
            }
          } else {
            overrides.push({
              userId,
              grantedPermissions: [],
              restrictedPermissions: [permission],
              grantedBy: "system",
              grantedAt: new Date().toISOString()
            });
          }
          return { permissionOverrides: overrides };
        }),

      setDepartmentRestriction: (userId, departmentIds, crossDepartment) =>
        set((state) => {
          const restrictions = [...state.departmentRestrictions];
          const index = restrictions.findIndex((r) => r.userId === userId);
          if (index >= 0) {
            restrictions[index] = { userId, departmentIds, crossDepartment };
          } else {
            restrictions.push({ userId, departmentIds, crossDepartment });
          }
          return { departmentRestrictions: restrictions };
        }),
    }),
    {
      name: "assetsphere-permissions",
    }
  )
);
