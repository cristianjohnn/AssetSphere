"use client";

import { motion } from "framer-motion";
import { Plus, Building2, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockDepartments } from "@/lib/mock-data";
import { PermissionGuard } from "@/components/shared/permission-guard";
import { PERMISSIONS } from "@/lib/rbac/permissions";

export default function DepartmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Departments</h1>
          <p className="text-sm text-text-secondary mt-1">Manage organizational departments</p>
        </div>
        <PermissionGuard require={PERMISSIONS.DEPARTMENTS_CREATE}>
          <Button className="glow-sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Department
          </Button>
        </PermissionGuard>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockDepartments.map((dept, i) => (
          <motion.div
            key={dept.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="hover:border-primary/20 transition-all cursor-pointer hover:-translate-y-0.5">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{dept.name}</h3>
                    <p className="text-xs text-text-secondary">{dept.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                  <div className="flex items-center gap-1 text-xs text-text-secondary">
                    <Users className="h-3.5 w-3.5" />
                    {dept.memberCount} members
                  </div>
                  <PermissionGuard require={PERMISSIONS.DEPARTMENTS_MANAGE}>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">Manage</Button>
                  </PermissionGuard>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
