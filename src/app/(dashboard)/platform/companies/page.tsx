"use client";

import { motion } from "framer-motion";
import { Building2, Search, Play, Settings } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth-store";
import { mockCompany } from "@/lib/mock-data";
import { PermissionGuard } from "@/components/shared/permission-guard";
import { PERMISSIONS } from "@/lib/rbac/permissions";
import { useRouter } from "next/navigation";

// For demo purposes, we'll create a few mock companies to show in the list
const companies = [
  mockCompany,
  {
    id: "comp-002",
    name: "Globex Corporation",
    code: "GLB2024",
    plan: "enterprise",
    isActive: true,
    createdAt: "2023-11-10T00:00:00Z",
    updatedAt: "2024-05-20T00:00:00Z",
  },
  {
    id: "comp-003",
    name: "Initech",
    code: "INI2023",
    plan: "starter",
    isActive: false,
    createdAt: "2023-05-15T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z",
  }
];

export default function PlatformCompaniesPage() {
  const { startImpersonation, user } = useAuthStore();
  const router = useRouter();

  if (user?.role !== "platform_admin") {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-text-secondary">
        Only Platform Administrators can access this page.
      </div>
    );
  }

  const handleImpersonate = (companyId: string, companyName: string) => {
    startImpersonation(companyId, companyName);
    router.push("/dashboard");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Platform Companies</h1>
          <p className="text-sm text-text-secondary mt-1">Manage all tenant companies across the platform</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <Input placeholder="Search companies..." className="pl-9 h-9" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.map((company, i) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="hover:border-primary/20 transition-colors">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <Badge variant={company.isActive ? "success" : "secondary"}>
                    {company.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
                
                <h3 className="font-semibold text-lg truncate mb-1">{company.name}</h3>
                <div className="text-sm text-text-secondary mb-4">Code: <span className="font-mono">{company.code}</span></div>
                
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50">
                  <Badge variant="outline" className="capitalize text-xs">{company.plan}</Badge>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-text-secondary hover:text-text-primary">
                      <Settings className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="default"
                      className="h-8 gap-1"
                      onClick={() => handleImpersonate(company.id, company.name)}
                      disabled={!company.isActive}
                    >
                      <Play className="h-3 w-3" />
                      Impersonate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
