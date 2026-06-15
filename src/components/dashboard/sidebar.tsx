"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Box, ArrowLeftRight, Calendar,
  Wrench, Ticket, BarChart3, Users, Building2,
  Bell, Settings, ChevronLeft, LogOut, Hexagon, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useRouter } from "next/navigation";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS, type Permission } from "@/lib/rbac/permissions";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

type NavItem = {
  label: string;
  href: string;
  icon: any;
  require?: Permission;
  requireAny?: Permission[];
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Asset Management",
    items: [
      { label: "Assets", href: "/assets", icon: Box, require: PERMISSIONS.ASSETS_VIEW },
      { label: "Borrow Requests", href: "/borrow-requests", icon: ArrowLeftRight, requireAny: [PERMISSIONS.BORROW_VIEW, PERMISSIONS.BORROW_APPROVE] },
      { label: "Reservations", href: "/reservations", icon: Calendar, requireAny: [PERMISSIONS.RESERVATIONS_VIEW, PERMISSIONS.RESERVATIONS_APPROVE] },
      { label: "Maintenance", href: "/maintenance", icon: Wrench, requireAny: [PERMISSIONS.MAINTENANCE_VIEW, PERMISSIONS.MAINTENANCE_MANAGE] },
    ],
  },
  {
    label: "Support",
    items: [
      { label: "Tickets", href: "/tickets", icon: Ticket, requireAny: [PERMISSIONS.TICKETS_VIEW_OWN, PERMISSIONS.TICKETS_VIEW] },
    ],
  },
  {
    label: "Analytics",
    items: [
      { label: "Reports", href: "/reports", icon: BarChart3, require: PERMISSIONS.REPORTS_VIEW },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "Users", href: "/users", icon: Users, requireAny: [PERMISSIONS.USERS_VIEW, PERMISSIONS.USERS_MANAGE] },
      { label: "Departments", href: "/departments", icon: Building2, requireAny: [PERMISSIONS.DEPARTMENTS_VIEW, PERMISSIONS.DEPARTMENTS_MANAGE] },
      { label: "Notifications", href: "/notifications", icon: Bell, requireAny: [PERMISSIONS.NOTIFICATIONS_VIEW, PERMISSIONS.NOTIFICATIONS_MANAGE] },
      { label: "Settings", href: "/settings", icon: Settings, require: PERMISSIONS.SETTINGS_MANAGE },
    ],
  },
];

export function DashboardSidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { user, company, logout, impersonating } = useAuthStore();
  const router = useRouter();
  const { can, canAny, role } = usePermissions();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const filteredGroups = navGroups.map(group => ({
    ...group,
    items: group.items.filter(item => {
      if (item.require && !can(item.require)) return false;
      if (item.requireAny && !canAny(item.requireAny)) return false;
      return true;
    })
  })).filter(group => group.items.length > 0);

  if (role === "platform_admin") {
    filteredGroups.push({
      label: "Platform",
      items: [
        { label: "Companies", href: "/platform/companies", icon: Building2 },
      ]
    });
  }

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-screen bg-sidebar-background border-r border-sidebar-border flex flex-col transition-all duration-300",
          collapsed ? "w-[70px]" : "w-[260px]",
          "max-lg:-translate-x-full max-lg:data-[open=true]:translate-x-0"
        )}
        data-open={!collapsed}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-sidebar-border">
          <Link href="/dashboard" className="flex items-center gap-2.5 min-w-0">
            <Hexagon className="h-7 w-7 text-primary flex-shrink-0" strokeWidth={1.5} />
            {!collapsed && (
              <span className="text-base font-bold tracking-tight truncate">
                AssetSphere
              </span>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 flex-shrink-0 hidden lg:flex"
            onClick={onToggle}
          >
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 flex-shrink-0 lg:hidden"
            onClick={onToggle}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Company Badge */}
        {!collapsed && (company || impersonating) && (
          <div className="px-4 py-3 border-b border-sidebar-border">
            <div className={cn("px-3 py-2 rounded-lg text-xs", impersonating ? "bg-warning/10" : "bg-sidebar-accent")}>
              <div className={cn("font-semibold truncate", impersonating ? "text-warning" : "text-sidebar-accent-foreground")}>
                {impersonating ? impersonating.companyName : company?.name}
              </div>
              <div className="text-text-secondary mt-0.5">
                {impersonating ? "Impersonating" : `Code: ${company?.code}`}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <ScrollArea className="flex-1 py-2">
          <nav className="px-2 space-y-4">
            {filteredGroups.map((group) => (
              <div key={group.label}>
                {!collapsed && (
                  <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
                    {group.label}
                  </div>
                )}
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                          isActive
                            ? "bg-sidebar-primary/10 text-sidebar-primary font-medium"
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                          collapsed && "justify-center px-2"
                        )}
                        title={collapsed ? item.label : undefined}
                      >
                        <Icon className={cn("h-4 w-4 flex-shrink-0", isActive && "text-sidebar-primary")} />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </ScrollArea>

        {/* User Section */}
        <div className="border-t border-sidebar-border p-3">
          {collapsed ? (
            <Button
              variant="ghost"
              size="icon"
              className="w-full"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary flex-shrink-0">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">
                  {user?.firstName} {user?.lastName}
                </div>
                <div className="text-[10px] text-text-tertiary truncate capitalize">
                  {user?.role?.replace("_", " ")}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 flex-shrink-0"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
