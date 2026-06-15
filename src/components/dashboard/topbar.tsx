"use client";

import { Bell, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/stores/auth-store";
import { mockNotifications } from "@/lib/mock-data";

interface TopbarProps {
  onMenuToggle: () => void;
}

export function DashboardTopbar({ onMenuToggle }: TopbarProps) {
  const { user, impersonating, stopImpersonation } = useAuthStore();
  const unreadCount = mockNotifications.filter((n) => !n.isRead).length;

  return (
    <div className="sticky top-0 z-30 flex flex-col">
      {impersonating && (
        <div className="bg-warning/10 border-b border-warning/20 px-4 py-1.5 flex items-center justify-center gap-3 text-sm">
          <span className="text-warning font-medium">
            Impersonating: {impersonating.companyName}
          </span>
          <Button 
            variant="outline" 
            size="sm" 
            className="h-6 text-[10px] px-2 border-warning/50 hover:bg-warning/20 text-warning"
            onClick={stopImpersonation}
          >
            Exit Impersonation
          </Button>
        </div>
      )}
      <header className="flex items-center gap-4 h-14 px-4 lg:px-6 border-b border-border bg-background/95 backdrop-blur-sm">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden h-8 w-8"
        onClick={onMenuToggle}
      >
        <Menu className="h-4 w-4" />
      </Button>

      {/* Search */}
      <div className="flex-1 max-w-md hidden sm:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <Input
            placeholder="Search assets, tickets, users..."
            className="pl-9 h-9 bg-muted/50 border-0 focus-visible:ring-1"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-9 w-9">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              Notifications
              <Badge variant="secondary" className="text-[10px]">{unreadCount} new</Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {mockNotifications.slice(0, 4).map((n) => (
              <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                <div className="flex items-center gap-2 w-full">
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${n.isRead ? "bg-transparent" : "bg-primary"}`} />
                  <span className="text-sm font-medium truncate">{n.title}</span>
                </div>
                <span className="text-xs text-text-secondary pl-3.5 line-clamp-1">{n.message}</span>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-xs text-primary cursor-pointer">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Avatar */}
        <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-border ml-1">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className="hidden md:block">
            <div className="text-sm font-medium leading-none">
              {user?.firstName} {user?.lastName}
            </div>
            <div className="text-[10px] text-text-tertiary capitalize mt-0.5">
              {user?.role?.replace("_", " ")}
            </div>
          </div>
        </div>
      </div>
      </header>
    </div>
  );
}
