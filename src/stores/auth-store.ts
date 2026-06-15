import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, Company, AuthState } from "@/types";
import { resolveEffectiveAccess, type EffectiveAccess, type UserPermissionOverride, type DepartmentRestriction } from "@/lib/rbac/resolve-access";
import { getSystemRoleTemplate, type RoleTemplate } from "@/lib/rbac/roles";
import { getOverridesForUser, getDepartmentRestrictionForUser, mockCustomRole } from "@/lib/mock-data";

export interface SessionInfo {
  id: string;
  userId: string;
  deviceInfo: string;
  ipAddress: string;
  createdAt: string;
  lastActive: string;
  isCurrent: boolean;
}

interface AuthStore extends AuthState {
  roleTemplate: RoleTemplate | null;
  permissionOverrides: UserPermissionOverride | null;
  departmentRestrictions: DepartmentRestriction | null;
  effectiveAccess: EffectiveAccess | null;
  impersonating: { companyId: string; companyName: string } | null;
  sessions: SessionInfo[];

  login: (user: User, company: Company | null, token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  updateUser: (user: Partial<User>) => void;
  startImpersonation: (companyId: string, companyName: string) => void;
  stopImpersonation: () => void;
  refreshPermissions: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      company: null,
      isAuthenticated: false,
      isLoading: false,
      token: null,
      
      roleTemplate: null,
      permissionOverrides: null,
      departmentRestrictions: null,
      effectiveAccess: null,
      impersonating: null,
      sessions: [],

      login: (user, company, token) => {
        const customRoleTemplate = user.customRoleId === mockCustomRole.id ? mockCustomRole : undefined;
        const permissionOverrides = getOverridesForUser(user.id);
        const departmentRestrictions = getDepartmentRestrictionForUser(user.id);
        
        const effectiveAccess = resolveEffectiveAccess({
          userId: user.id,
          role: user.role,
          companyId: company ? company.id : null,
          customRoleTemplate,
          overrides: permissionOverrides,
          departmentRestrictions,
          impersonatingCompanyId: null,
        });

        const newSession: SessionInfo = {
          id: `session-${Date.now()}`,
          userId: user.id,
          deviceInfo: typeof navigator !== "undefined" ? navigator.userAgent : "Unknown Device",
          ipAddress: "127.0.0.1",
          createdAt: new Date().toISOString(),
          lastActive: new Date().toISOString(),
          isCurrent: true,
        };

        set({
          user,
          company,
          isAuthenticated: true,
          isLoading: false,
          token,
          roleTemplate: customRoleTemplate || getSystemRoleTemplate(user.role),
          permissionOverrides,
          departmentRestrictions,
          effectiveAccess,
          impersonating: null,
          sessions: [newSession],
        });
      },

      logout: () =>
        set({
          user: null,
          company: null,
          isAuthenticated: false,
          isLoading: false,
          token: null,
          roleTemplate: null,
          permissionOverrides: null,
          departmentRestrictions: null,
          effectiveAccess: null,
          impersonating: null,
          sessions: [],
        }),

      setLoading: (isLoading) => set({ isLoading }),

      updateUser: (updates) =>
        set((state) => {
          if (!state.user) return state;
          return { user: { ...state.user, ...updates } };
        }),

      startImpersonation: (companyId, companyName) =>
        set((state) => {
          if (state.user?.role !== "platform_admin" || !state.effectiveAccess) return state;
          
          const newAccess = resolveEffectiveAccess({
            userId: state.user.id,
            role: state.user.role,
            companyId: state.company ? state.company.id : null,
            impersonatingCompanyId: companyId,
          });

          return {
            impersonating: { companyId, companyName },
            effectiveAccess: newAccess,
          };
        }),

      stopImpersonation: () =>
        set((state) => {
          if (state.user?.role !== "platform_admin" || !state.effectiveAccess) return state;
          
          const newAccess = resolveEffectiveAccess({
            userId: state.user.id,
            role: state.user.role,
            companyId: state.company ? state.company.id : null,
            impersonatingCompanyId: null,
          });

          return {
            impersonating: null,
            effectiveAccess: newAccess,
          };
        }),

      refreshPermissions: () =>
        set((state) => {
          if (!state.user || !state.company) return state;
          
          const customRoleTemplate = state.user.customRoleId === mockCustomRole.id ? mockCustomRole : undefined;
          const permissionOverrides = getOverridesForUser(state.user.id);
          const departmentRestrictions = getDepartmentRestrictionForUser(state.user.id);
          
          const effectiveAccess = resolveEffectiveAccess({
            userId: state.user.id,
            role: state.user.role,
            companyId: state.company.id,
            customRoleTemplate,
            overrides: permissionOverrides,
            departmentRestrictions,
            impersonatingCompanyId: state.impersonating?.companyId ?? null,
          });

          return {
            roleTemplate: customRoleTemplate || getSystemRoleTemplate(state.user.role),
            permissionOverrides,
            departmentRestrictions,
            effectiveAccess,
          };
        }),
    }),
    {
      name: "assetsphere-auth",
      partialize: (state) => ({
        user: state.user,
        company: state.company,
        isAuthenticated: state.isAuthenticated,
        token: state.token,
      }),
      onRehydrateStorage: () => (state) => {
        // When zustand persists data, effectiveAccess is NOT saved because it has a Set.
        // On rehydration, we need to recalculate permissions if user is authenticated.
        if (state && state.isAuthenticated && state.user && state.company) {
          state.refreshPermissions();
        }
      },
    }
  )
);
