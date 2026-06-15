"use client";

import { BarChart3, Download, FileText, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

const reportTypes = [
  { name: "Asset Inventory Report", desc: "Complete list of all assets with status and values", icon: "📦", date: "Jun 10, 2024" },
  { name: "Borrowing Activity Report", desc: "All borrow requests, approvals, and returns", icon: "🔄", date: "Jun 09, 2024" },
  { name: "Maintenance Summary", desc: "Scheduled and completed maintenance records", icon: "🔧", date: "Jun 08, 2024" },
  { name: "Ticket Resolution Report", desc: "Ticket volumes, SLA compliance, and satisfaction", icon: "🎫", date: "Jun 07, 2024" },
  { name: "User Activity Report", desc: "Login activity and user engagement metrics", icon: "👥", date: "Jun 06, 2024" },
  { name: "Department Performance", desc: "Asset utilization and efficiency per department", icon: "🏢", date: "Jun 05, 2024" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
          <p className="text-sm text-text-secondary mt-1">Generate and export reports</p>
        </div>
      </div>

      <Tabs defaultValue="reports">
        <TabsList>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reportTypes.map((report, i) => (
              <motion.div
                key={report.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="hover:border-primary/20 transition-all cursor-pointer">
                  <CardContent className="p-5">
                    <div className="text-2xl mb-3">{report.icon}</div>
                    <h3 className="font-semibold text-sm mb-1">{report.name}</h3>
                    <p className="text-xs text-text-secondary mb-4">{report.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-text-tertiary">Last: {report.date}</span>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="h-7 text-[10px]">
                          <Download className="h-3 w-3 mr-1" /> PDF
                        </Button>
                        <Button variant="outline" size="sm" className="h-7 text-[10px]">CSV</Button>
                        <Button variant="outline" size="sm" className="h-7 text-[10px]">Excel</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Asset Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-1.5 h-32">
                  {[45, 58, 52, 68, 62, 75, 70, 82, 78, 88, 85, 92].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                      className="flex-1 rounded-t bg-primary/40 min-w-0"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  Ticket Volume
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-1.5 h-32">
                  {[30, 42, 38, 55, 48, 60, 52, 65, 58, 70, 62, 75].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                      className="flex-1 rounded-t bg-chart-4/40 min-w-0"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
