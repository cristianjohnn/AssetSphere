"use client";

import { Calendar, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockReservations } from "@/lib/mock-data";
import { PermissionGuard } from "@/components/shared/permission-guard";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/rbac/permissions";

export default function ReservationsPage() {
  const { canAccessRecord } = usePermissions();
  const accessibleReservations = mockReservations.filter((r) => canAccessRecord(r.asset || r));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reservations</h1>
          <p className="text-sm text-text-secondary mt-1">Schedule and manage asset reservations</p>
        </div>
        <PermissionGuard require={PERMISSIONS.RESERVATIONS_CREATE}>
          <Button className="glow-sm">
            <Plus className="h-4 w-4 mr-2" />
            New Reservation
          </Button>
        </PermissionGuard>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left font-medium text-text-secondary p-3">User</th>
                <th className="text-left font-medium text-text-secondary p-3">Asset</th>
                <th className="text-left font-medium text-text-secondary p-3">Start</th>
                <th className="text-left font-medium text-text-secondary p-3">End</th>
                <th className="text-left font-medium text-text-secondary p-3 hidden md:table-cell">Reason</th>
                <th className="text-left font-medium text-text-secondary p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {accessibleReservations.map((res) => (
                <tr key={res.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-semibold text-primary">
                        {res.user?.firstName?.[0]}{res.user?.lastName?.[0]}
                      </div>
                      <span className="text-sm font-medium">{res.user?.firstName} {res.user?.lastName}</span>
                    </div>
                  </td>
                  <td className="p-3 text-sm">{res.asset?.name}</td>
                  <td className="p-3 text-xs text-text-secondary">{res.startDate}</td>
                  <td className="p-3 text-xs text-text-secondary">{res.endDate}</td>
                  <td className="p-3 hidden md:table-cell text-xs text-text-secondary truncate max-w-[200px]">{res.reason}</td>
                  <td className="p-3">
                    <Badge variant={
                      res.status === "approved" ? "success" :
                      res.status === "pending" ? "warning" :
                      res.status === "completed" ? "info" : "secondary"
                    } className="text-[10px]">
                      {res.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
