"use client";

import { motion } from "framer-motion";
import {
  Box, ArrowLeftRight, Wrench, Ticket, Users,
  Building2, TrendingUp, TrendingDown, AlertTriangle,
  CheckCircle2, Clock, Activity,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  mockDashboardStats, mockBorrowRequests, mockTickets,
  mockMaintenanceRecords, mockAssets, mockAuditLogs,
} from "@/lib/mock-data";

const statCards = [
  { label: "Total Assets", value: mockDashboardStats.totalAssets, icon: Box, change: "+12%", trend: "up", color: "text-primary", bg: "bg-primary/10" },
  { label: "Available", value: mockDashboardStats.availableAssets, icon: CheckCircle2, change: "+3", trend: "up", color: "text-success", bg: "bg-success/10" },
  { label: "Borrowed", value: mockDashboardStats.borrowedAssets, icon: ArrowLeftRight, change: "-2", trend: "down", color: "text-info", bg: "bg-info/10" },
  { label: "Maintenance", value: mockDashboardStats.maintenanceAssets, icon: Wrench, change: "+1", trend: "up", color: "text-warning", bg: "bg-warning/10" },
  { label: "Open Tickets", value: mockDashboardStats.openTickets, icon: Ticket, change: "0", trend: "neutral", color: "text-destructive", bg: "bg-destructive/10" },
  { label: "Pending Requests", value: mockDashboardStats.pendingRequests, icon: Clock, change: "+2", trend: "up", color: "text-chart-4", bg: "bg-chart-4/10" },
  { label: "Active Users", value: mockDashboardStats.activeUsers, icon: Users, change: "+1", trend: "up", color: "text-chart-2", bg: "bg-chart-2/10" },
  { label: "Departments", value: mockDashboardStats.departmentCount, icon: Building2, change: "0", trend: "neutral", color: "text-chart-3", bg: "bg-chart-3/10" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function DashboardPage() {
  const assetUtilization = Math.round(
    ((mockDashboardStats.totalAssets - mockDashboardStats.availableAssets) /
      mockDashboardStats.totalAssets) *
      100
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">
          Welcome back. Here&apos;s an overview of your organization.
        </p>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.label} variants={item}>
              <Card className="hover:border-primary/20 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={cn("p-2 rounded-lg", stat.bg)}>
                      <Icon className={cn("h-4 w-4", stat.color)} />
                    </div>
                    {stat.trend !== "neutral" && (
                      <div className={cn(
                        "flex items-center gap-0.5 text-[11px] font-medium",
                        stat.trend === "up" ? "text-success" : "text-destructive"
                      )}>
                        {stat.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        {stat.change}
                      </div>
                    )}
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-xs text-text-secondary mt-0.5">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Asset Utilization */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              Asset Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Overall utilization</span>
                <span className="text-sm font-semibold">{assetUtilization}%</span>
              </div>
              <Progress value={assetUtilization} className="h-2" />

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
                {[
                  { label: "Available", count: 4, total: 10, color: "bg-success" },
                  { label: "Assigned", count: 2, total: 10, color: "bg-info" },
                  { label: "Borrowed", count: 1, total: 10, color: "bg-chart-4" },
                  { label: "Reserved", count: 1, total: 10, color: "bg-warning" },
                  { label: "Maintenance", count: 1, total: 10, color: "bg-chart-3" },
                  { label: "Retired", count: 1, total: 10, color: "bg-muted" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2 text-sm">
                    <div className={cn("w-2 h-2 rounded-full", s.color)} />
                    <span className="text-text-secondary">{s.label}</span>
                    <span className="font-medium ml-auto">{s.count}</span>
                  </div>
                ))}
              </div>

              {/* Mini chart bars */}
              <div className="flex items-end gap-1.5 h-24 mt-4 pt-4 border-t border-border/50">
                {[35, 52, 48, 65, 58, 72, 60, 78, 55, 82, 68, 88].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className={cn(
                      "flex-1 rounded-t min-w-0",
                      i === 11 ? "bg-primary" : "bg-primary/30"
                    )}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[10px] text-text-tertiary">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
                <span>May</span><span>Jun</span><span>Jul</span><span>Aug</span>
                <span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Tickets */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Ticket className="h-4 w-4 text-primary" />
              Recent Tickets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockTickets.slice(0, 4).map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className={cn(
                    "w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0",
                    ticket.priority === "critical" ? "bg-destructive" :
                    ticket.priority === "high" ? "bg-warning" :
                    ticket.priority === "medium" ? "bg-info" : "bg-muted"
                  )} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{ticket.title}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={
                        ticket.status === "open" ? "info" :
                        ticket.status === "in-progress" ? "warning" :
                        ticket.status === "resolved" ? "success" : "secondary"
                      } className="text-[10px] h-5">
                        {ticket.status}
                      </Badge>
                      <span className="text-[10px] text-text-tertiary">
                        {ticket.ticketNumber}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pending Requests */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <ArrowLeftRight className="h-4 w-4 text-primary" />
              Pending Borrow Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockBorrowRequests.filter((r) => r.status === "pending").map((req) => (
                <div key={req.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-warning/10 flex items-center justify-center text-xs font-semibold text-warning">
                    {req.requester?.firstName?.[0]}{req.requester?.lastName?.[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">
                      {req.requester?.firstName} {req.requester?.lastName}
                    </div>
                    <div className="text-xs text-text-secondary truncate">
                      {req.asset?.name} • Due: {req.expectedReturn}
                    </div>
                  </div>
                  <Badge variant="warning" className="text-[10px]">Pending</Badge>
                </div>
              ))}
              {mockBorrowRequests.filter((r) => r.status === "pending").length === 0 && (
                <p className="text-sm text-text-secondary text-center py-4">No pending requests</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockAuditLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-start gap-3 text-sm">
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-semibold flex-shrink-0 mt-0.5">
                    {log.user?.firstName?.[0]}{log.user?.lastName?.[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-medium">{log.user?.firstName}</span>{" "}
                    <span className="text-text-secondary">{log.details}</span>
                    <div className="text-[10px] text-text-tertiary mt-0.5">
                      {new Date(log.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
