"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Ticket, Plus, Search, MessageSquare,
  AlertCircle, Clock, CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { mockTickets } from "@/lib/mock-data";
import type { TicketPriority } from "@/types";
import { PermissionGuard } from "@/components/shared/permission-guard";
import { usePermissions } from "@/hooks/use-permissions";
import { PERMISSIONS } from "@/lib/rbac/permissions";

const priorityColor: Record<TicketPriority, string> = {
  critical: "bg-destructive",
  high: "bg-warning",
  medium: "bg-info",
  low: "bg-muted",
};

export default function TicketsPage() {
  const { canAccessRecord } = usePermissions();
  const accessibleTickets = mockTickets.filter((t) => canAccessRecord(t));
  const [selectedId, setSelectedId] = useState<string | null>(accessibleTickets[0]?.id || null);
  const selected = accessibleTickets.find((t) => t.id === selectedId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tickets</h1>
          <p className="text-sm text-text-secondary mt-1">Support tickets and issue tracking</p>
        </div>
        <PermissionGuard require={PERMISSIONS.TICKETS_CREATE}>
          <Button className="glow-sm">
            <Plus className="h-4 w-4 mr-2" />
            Create Ticket
          </Button>
        </PermissionGuard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-[600px]">
        {/* Ticket List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-2 px-3 pt-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-text-secondary" />
              <Input placeholder="Search tickets..." className="pl-9 h-8 text-xs" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[520px]">
              {accessibleTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  onClick={() => setSelectedId(ticket.id)}
                  className={cn(
                    "px-4 py-3 border-b border-border/50 cursor-pointer transition-colors",
                    selectedId === ticket.id ? "bg-accent" : "hover:bg-muted/50"
                  )}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className={cn("w-2 h-2 rounded-full flex-shrink-0", priorityColor[ticket.priority])} />
                    <span className="text-xs text-text-tertiary font-mono">{ticket.ticketNumber}</span>
                    <Badge variant={
                      ticket.status === "open" ? "info" :
                      ticket.status === "in-progress" ? "warning" :
                      ticket.status === "resolved" ? "success" : "secondary"
                    } className="text-[9px] h-4 ml-auto">
                      {ticket.status}
                    </Badge>
                  </div>
                  <div className="text-sm font-medium truncate">{ticket.title}</div>
                  <div className="text-[11px] text-text-secondary mt-1 flex items-center gap-2">
                    <span>{ticket.reporter?.firstName} {ticket.reporter?.lastName}</span>
                    <span>•</span>
                    <span>{ticket.category}</span>
                  </div>
                </div>
              ))}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Ticket Detail */}
        <Card className="lg:col-span-2">
          {selected ? (
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="p-4 border-b border-border/50">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-text-tertiary">{selected.ticketNumber}</span>
                      <Badge variant={
                        selected.status === "open" ? "info" :
                        selected.status === "in-progress" ? "warning" :
                        selected.status === "resolved" ? "success" : "secondary"
                      } className="text-[10px]">
                        {selected.status}
                      </Badge>
                      <Badge variant={
                        selected.priority === "critical" ? "error" :
                        selected.priority === "high" ? "warning" : "outline"
                      } className="text-[10px] capitalize">
                        {selected.priority}
                      </Badge>
                    </div>
                    <h2 className="text-lg font-semibold">{selected.title}</h2>
                    <p className="text-xs text-text-secondary mt-1">
                      Reported by {selected.reporter?.firstName} {selected.reporter?.lastName} • {selected.category}
                      {selected.asset && ` • ${selected.asset.name}`}
                    </p>
                  </div>
                  {selected.slaDeadline && (
                    <div className="flex items-center gap-1 text-xs text-warning">
                      <Clock className="h-3 w-3" />
                      SLA: {new Date(selected.slaDeadline).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4 min-h-[300px]">
                <div className="space-y-4">
                  {/* Description */}
                  <div className="text-sm text-text-secondary bg-muted/30 rounded-lg p-3">
                    {selected.description}
                  </div>

                  {selected.messages?.map((msg) => (
                    <div key={msg.id} className={cn(
                      "flex gap-3",
                      msg.isInternal && "opacity-60"
                    )}>
                      <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-semibold text-primary flex-shrink-0">
                        {msg.sender?.firstName?.[0]}{msg.sender?.lastName?.[0]}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">{msg.sender?.firstName} {msg.sender?.lastName}</span>
                          {msg.isInternal && <Badge variant="outline" className="text-[9px] h-4">Internal</Badge>}
                          <span className="text-[10px] text-text-tertiary ml-auto">
                            {new Date(msg.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-sm text-text-secondary bg-muted/30 rounded-lg p-3">
                          {msg.message}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Reply Input */}
              <PermissionGuard require={PERMISSIONS.CHAT_SEND}>
                <div className="p-4 border-t border-border/50">
                  <div className="flex gap-2">
                    <Input placeholder="Type a message..." className="flex-1 h-9" />
                    <Button size="sm" className="h-9">
                      <MessageSquare className="h-3.5 w-3.5 mr-2" />
                      Send
                    </Button>
                  </div>
                </div>
              </PermissionGuard>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-text-secondary text-sm">
              Select a ticket to view details
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
