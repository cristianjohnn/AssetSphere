"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopbar } from "@/components/dashboard/topbar";
import { cn } from "@/lib/utils";
import { usePermissions } from "@/hooks/use-permissions";
import { AccessDenied } from "@/components/shared/access-denied";
import { PERMISSIONS, type Permission } from "@/lib/rbac/permissions";

const ROUTE_PERMISSIONS: Record<string, Permission | Permission[]> = {
  "/assets": PERMISSIONS.ASSETS_VIEW,
  "/borrow-requests": [PERMISSIONS.BORROW_VIEW, PERMISSIONS.BORROW_APPROVE],
  "/reservations": [PERMISSIONS.RESERVATIONS_VIEW, PERMISSIONS.RESERVATIONS_APPROVE],
  "/maintenance": [PERMISSIONS.MAINTENANCE_VIEW, PERMISSIONS.MAINTENANCE_MANAGE],
  "/tickets": [PERMISSIONS.TICKETS_VIEW_OWN, PERMISSIONS.TICKETS_VIEW],
  "/reports": PERMISSIONS.REPORTS_VIEW,
  "/users": [PERMISSIONS.USERS_VIEW, PERMISSIONS.USERS_MANAGE],
  "/departments": [PERMISSIONS.DEPARTMENTS_VIEW, PERMISSIONS.DEPARTMENTS_MANAGE],
  "/settings": PERMISSIONS.SETTINGS_MANAGE,
  "/notifications": [PERMISSIONS.NOTIFICATIONS_VIEW, PERMISSIONS.NOTIFICATIONS_MANAGE],
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { can, canAny } = usePermissions();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [mounted, isAuthenticated, router]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  let hasAccess = true;
  for (const [route, req] of Object.entries(ROUTE_PERMISSIONS)) {
    if (pathname.startsWith(route)) {
      if (Array.isArray(req)) {
        hasAccess = canAny(req);
      } else {
        hasAccess = can(req);
      }
      break;
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div
        className={cn(
          "flex-1 flex flex-col transition-all duration-300",
          sidebarCollapsed ? "lg:ml-[70px]" : "lg:ml-[260px]"
        )}
      >
        <DashboardTopbar onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {hasAccess ? children : <AccessDenied />}
        </main>
      </div>
    </div>
  );
}
