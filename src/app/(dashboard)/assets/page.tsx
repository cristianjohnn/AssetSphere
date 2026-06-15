"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus, Search, Filter, Grid3X3, List, MoreHorizontal,
  Eye, Edit, Trash2, QrCode, Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn, statusColors, formatCurrency, formatDate } from "@/lib/utils";
import { mockAssets } from "@/lib/mock-data";
import type { AssetStatus } from "@/types";
import { PermissionGuard } from "@/components/shared/permission-guard";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/rbac/permissions";

const statusVariant: Record<AssetStatus, "success" | "info" | "warning" | "purple" | "error" | "secondary"> = {
  available: "success",
  borrowed: "info",
  reserved: "warning",
  assigned: "purple",
  maintenance: "error",
  retired: "secondary",
};

export default function AssetsPage() {
  const [view, setView] = useState<"grid" | "table">("table");
  const [search, setSearch] = useState("");
  const { canAccessRecord } = usePermissions();

  const filtered = mockAssets
    .filter((a) => canAccessRecord(a))
    .filter((a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.assetId.toLowerCase().includes(search.toLowerCase()) ||
      a.category.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Assets</h1>
          <p className="text-sm text-text-secondary mt-1">
            Manage and track all organization assets
          </p>
        </div>
        <PermissionGuard require={PERMISSIONS.ASSETS_CREATE}>
          <Button className="glow-sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Asset
          </Button>
        </PermissionGuard>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <Input
            placeholder="Search assets..."
            className="pl-9 h-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-3.5 w-3.5 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-3.5 w-3.5 mr-2" />
            Export
          </Button>
          <div className="flex items-center border rounded-lg overflow-hidden">
            <Button
              variant={view === "table" ? "secondary" : "ghost"}
              size="sm"
              className="rounded-none h-8"
              onClick={() => setView("table")}
            >
              <List className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={view === "grid" ? "secondary" : "ghost"}
              size="sm"
              className="rounded-none h-8"
              onClick={() => setView("grid")}
            >
              <Grid3X3 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        {["All", "Available", "Borrowed", "Reserved", "Assigned", "Maintenance", "Retired"].map((s) => (
          <Badge
            key={s}
            variant={s === "All" ? "default" : "outline"}
            className="cursor-pointer hover:bg-accent transition-colors"
          >
            {s} {s === "All" && `(${mockAssets.length})`}
          </Badge>
        ))}
      </div>

      {/* Table View */}
      {view === "table" ? (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left font-medium text-text-secondary p-3">Asset ID</th>
                  <th className="text-left font-medium text-text-secondary p-3">Name</th>
                  <th className="text-left font-medium text-text-secondary p-3 hidden md:table-cell">Category</th>
                  <th className="text-left font-medium text-text-secondary p-3 hidden lg:table-cell">Department</th>
                  <th className="text-left font-medium text-text-secondary p-3">Status</th>
                  <th className="text-left font-medium text-text-secondary p-3 hidden lg:table-cell">Value</th>
                  <th className="text-right font-medium text-text-secondary p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((asset, i) => (
                  <motion.tr
                    key={asset.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-b last:border-0 hover:bg-muted/30 transition-colors cursor-pointer"
                  >
                    <td className="p-3 font-mono text-xs text-text-tertiary">{asset.assetId}</td>
                    <td className="p-3">
                      <div className="font-medium">{asset.name}</div>
                      <div className="text-xs text-text-secondary">{asset.brand} {asset.model}</div>
                    </td>
                    <td className="p-3 hidden md:table-cell text-text-secondary">{asset.category}</td>
                    <td className="p-3 hidden lg:table-cell text-text-secondary">{asset.department?.name || "—"}</td>
                    <td className="p-3">
                      <Badge variant={statusVariant[asset.status]} className="text-[10px]">
                        {asset.status}
                      </Badge>
                    </td>
                    <td className="p-3 hidden lg:table-cell text-text-secondary">
                      {asset.currentValue ? formatCurrency(asset.currentValue) : "—"}
                    </td>
                    <td className="p-3 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <MoreHorizontal className="h-3.5 w-3.5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem><Eye className="h-3.5 w-3.5 mr-2" /> View</DropdownMenuItem>
                          <PermissionGuard require={PERMISSIONS.ASSETS_EDIT}>
                            <DropdownMenuItem><Edit className="h-3.5 w-3.5 mr-2" /> Edit</DropdownMenuItem>
                          </PermissionGuard>
                          <DropdownMenuItem><QrCode className="h-3.5 w-3.5 mr-2" /> QR Code</DropdownMenuItem>
                          <PermissionGuard require={PERMISSIONS.ASSETS_DELETE}>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive"><Trash2 className="h-3.5 w-3.5 mr-2" /> Delete</DropdownMenuItem>
                          </PermissionGuard>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((asset, i) => (
            <motion.div
              key={asset.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="hover:border-primary/20 transition-all hover:-translate-y-0.5 cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-xs font-mono text-text-tertiary">{asset.assetId}</div>
                    <Badge variant={statusVariant[asset.status]} className="text-[10px]">
                      {asset.status}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-sm mb-1 truncate">{asset.name}</h3>
                  <p className="text-xs text-text-secondary mb-3">{asset.brand} {asset.model}</p>
                  <div className="flex items-center justify-between text-xs text-text-secondary pt-3 border-t border-border/50">
                    <span>{asset.category}</span>
                    <span>{asset.currentValue ? formatCurrency(asset.currentValue) : "—"}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
