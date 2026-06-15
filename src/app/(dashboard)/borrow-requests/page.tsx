"use client";

import { motion } from "framer-motion";
import { ArrowLeftRight, Clock, Check, X, RotateCcw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockBorrowRequests } from "@/lib/mock-data";
import type { BorrowStatus } from "@/types";
import { PermissionGuard } from "@/components/shared/permission-guard";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/rbac/permissions";

const statusVariant: Record<BorrowStatus, "warning" | "success" | "error" | "cyan" | "info"> = {
  pending: "warning",
  approved: "success",
  rejected: "error",
  returned: "cyan",
  overdue: "error",
};

export default function BorrowRequestsPage() {
  const { canAccessRecord, can } = usePermissions();
  const accessibleRequests = mockBorrowRequests.filter((r) => canAccessRecord(r.asset || r));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Borrow Requests</h1>
          <p className="text-sm text-text-secondary mt-1">Manage asset borrowing requests</p>
        </div>
        <PermissionGuard require={PERMISSIONS.BORROW_CREATE}>
          <Button className="glow-sm">
            <ArrowLeftRight className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </PermissionGuard>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Pending", count: accessibleRequests.filter(r => r.status === "pending").length, icon: Clock, color: "text-warning bg-warning/10" },
          { label: "Approved", count: accessibleRequests.filter(r => r.status === "approved").length, icon: Check, color: "text-success bg-success/10" },
          { label: "Returned", count: accessibleRequests.filter(r => r.status === "returned").length, icon: RotateCcw, color: "text-info bg-info/10" },
          { label: "Rejected", count: accessibleRequests.filter(r => r.status === "rejected").length, icon: X, color: "text-destructive bg-destructive/10" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.color.split(" ")[1]}`}>
                  <Icon className={`h-4 w-4 ${stat.color.split(" ")[0]}`} />
                </div>
                <div>
                  <div className="text-xl font-bold">{stat.count}</div>
                  <div className="text-xs text-text-secondary">{stat.label}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Requests List */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left font-medium text-text-secondary p-3">Requester</th>
                <th className="text-left font-medium text-text-secondary p-3">Asset</th>
                <th className="text-left font-medium text-text-secondary p-3 hidden md:table-cell">Reason</th>
                <th className="text-left font-medium text-text-secondary p-3 hidden lg:table-cell">Return Date</th>
                <th className="text-left font-medium text-text-secondary p-3">Status</th>
                <th className="text-right font-medium text-text-secondary p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {accessibleRequests.map((req, i) => (
                <motion.tr
                  key={req.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-semibold text-primary">
                        {req.requester?.firstName?.[0]}{req.requester?.lastName?.[0]}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{req.requester?.firstName} {req.requester?.lastName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-sm">{req.asset?.name || "—"}</td>
                  <td className="p-3 hidden md:table-cell text-xs text-text-secondary max-w-[200px] truncate">{req.reason}</td>
                  <td className="p-3 hidden lg:table-cell text-xs text-text-secondary">{req.expectedReturn}</td>
                  <td className="p-3">
                    <Badge variant={statusVariant[req.status]} className="text-[10px]">{req.status}</Badge>
                  </td>
                  <td className="p-3 text-right">
                    {req.status === "pending" && (
                      <div className="flex items-center gap-1 justify-end">
                        <PermissionGuard require={PERMISSIONS.BORROW_APPROVE}>
                          <Button variant="ghost" size="sm" className="h-7 text-xs text-success hover:bg-success/10 hover:text-success">Approve</Button>
                        </PermissionGuard>
                        <PermissionGuard require={PERMISSIONS.BORROW_REJECT}>
                          <Button variant="ghost" size="sm" className="h-7 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive">Reject</Button>
                        </PermissionGuard>
                      </div>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
