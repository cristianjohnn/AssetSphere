"use client";

import { motion } from "framer-motion";
import { Plus, Search, MoreHorizontal, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockUsers, mockDepartments } from "@/lib/mock-data";
import type { UserRole } from "@/types";

const roleVariant: Record<UserRole, "default" | "purple" | "info" | "secondary"> = {
  platform_admin: "default",
  company_admin: "purple",
  asset_manager: "info",
  employee: "secondary",
};

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Users</h1>
          <p className="text-sm text-text-secondary mt-1">Manage organization users and roles</p>
        </div>
        <Button className="glow-sm">
          <Plus className="h-4 w-4 mr-2" />
          Invite User
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
        <Input placeholder="Search users..." className="pl-9 h-9" />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left font-medium text-text-secondary p-3">User</th>
                <th className="text-left font-medium text-text-secondary p-3 hidden md:table-cell">Email</th>
                <th className="text-left font-medium text-text-secondary p-3 hidden lg:table-cell">Department</th>
                <th className="text-left font-medium text-text-secondary p-3">Role</th>
                <th className="text-left font-medium text-text-secondary p-3">Status</th>
                <th className="text-right font-medium text-text-secondary p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user, i) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                        {user.firstName[0]}{user.lastName[0]}
                      </div>
                      <div>
                        <div className="font-medium">{user.firstName} {user.lastName}</div>
                        <div className="text-xs text-text-tertiary">@{user.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 hidden md:table-cell text-text-secondary text-xs">{user.email}</td>
                  <td className="p-3 hidden lg:table-cell text-text-secondary text-xs">
                    {mockDepartments.find(d => d.id === user.departmentId)?.name || "—"}
                  </td>
                  <td className="p-3">
                    <Badge variant={roleVariant[user.role]} className="text-[10px] capitalize">
                      {user.role.replace("_", " ")}
                    </Badge>
                  </td>
                  <td className="p-3">
                    <div className={`w-2 h-2 rounded-full ${user.isActive ? "bg-success" : "bg-text-disabled"}`} title={user.isActive ? "Active" : "Inactive"} />
                  </td>
                  <td className="p-3 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Edit Role</DropdownMenuItem>
                        <DropdownMenuItem>Reset Password</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
