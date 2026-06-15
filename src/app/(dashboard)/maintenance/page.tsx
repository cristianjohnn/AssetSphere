"use client";

import { Wrench, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockMaintenanceRecords } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { PermissionGuard } from "@/components/shared/permission-guard";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/rbac/permissions";

export default function MaintenancePage() {
  const { canAccessRecord } = usePermissions();
  const accessibleRecords = mockMaintenanceRecords.filter((r) => {
    // Check access against the underlying asset if it exists, or the record itself
    return canAccessRecord(r.asset || r);
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Maintenance</h1>
          <p className="text-sm text-text-secondary mt-1">Schedule and track asset maintenance</p>
        </div>
        <PermissionGuard require={PERMISSIONS.MAINTENANCE_CREATE}>
          <Button className="glow-sm">
            <Plus className="h-4 w-4 mr-2" />
            Schedule Maintenance
          </Button>
        </PermissionGuard>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left font-medium text-text-secondary p-3">Asset</th>
                <th className="text-left font-medium text-text-secondary p-3">Type</th>
                <th className="text-left font-medium text-text-secondary p-3">Description</th>
                <th className="text-left font-medium text-text-secondary p-3 hidden md:table-cell">Date</th>
                <th className="text-left font-medium text-text-secondary p-3 hidden lg:table-cell">Cost</th>
                <th className="text-left font-medium text-text-secondary p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {accessibleRecords.map((rec) => (
                <tr key={rec.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="p-3 font-medium">{rec.asset?.name}</td>
                  <td className="p-3">
                    <Badge variant="outline" className="text-[10px] capitalize">{rec.type}</Badge>
                  </td>
                  <td className="p-3 text-text-secondary text-xs max-w-[250px] truncate">{rec.description}</td>
                  <td className="p-3 hidden md:table-cell text-xs text-text-secondary">{rec.scheduledDate}</td>
                  <td className="p-3 hidden lg:table-cell text-xs">{rec.cost ? formatCurrency(rec.cost) : "—"}</td>
                  <td className="p-3">
                    <Badge variant={
                      rec.status === "completed" ? "success" :
                      rec.status === "in-progress" ? "warning" :
                      rec.status === "scheduled" ? "info" : "secondary"
                    } className="text-[10px]">
                      {rec.status}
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
