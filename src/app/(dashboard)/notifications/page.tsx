"use client";

import { Bell, CheckCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockNotifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const typeColor: Record<string, string> = {
  info: "bg-info",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-destructive",
};

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="text-sm text-text-secondary mt-1">Stay updated on important events</p>
        </div>
        <Button variant="outline" size="sm">
          <CheckCheck className="h-4 w-4 mr-2" />
          Mark All Read
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {mockNotifications.map((notif) => (
            <div
              key={notif.id}
              className={cn(
                "flex items-start gap-4 p-4 border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors cursor-pointer",
                !notif.isRead && "bg-primary/5"
              )}
            >
              <div className={cn("w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0", typeColor[notif.type])} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{notif.title}</span>
                  {!notif.isRead && <Badge variant="default" className="text-[9px] h-4">New</Badge>}
                </div>
                <p className="text-xs text-text-secondary mt-0.5">{notif.message}</p>
                <span className="text-[10px] text-text-tertiary mt-1 block">
                  {new Date(notif.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
