"use client";

import { motion, Variants } from "framer-motion";
import {
  Box, ArrowLeftRight, Calendar, Wrench, Ticket,
  QrCode, BarChart3, FileText, ScrollText,
  Building2, Shield, Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  { icon: Box, title: "Asset Inventory", description: "Track every asset with detailed records, photos, QR codes, and complete lifecycle management.", color: "from-chart-1 to-chart-2" },
  { icon: ArrowLeftRight, title: "Borrowing", description: "Streamline asset borrowing with request workflows, approval chains, and automatic return tracking.", color: "from-chart-2 to-chart-3" },
  { icon: Calendar, title: "Reservations", description: "Schedule and manage asset reservations with calendar views, conflict detection, and notifications.", color: "from-chart-3 to-chart-4" },
  { icon: Wrench, title: "Maintenance", description: "Schedule preventive, corrective, and inspection maintenance with cost tracking and history.", color: "from-chart-4 to-chart-5" },
  { icon: Ticket, title: "Ticketing", description: "Full ticketing system with chat conversations, escalation workflows, SLA tracking, and satisfaction ratings.", color: "from-chart-5 to-primary" },
  { icon: QrCode, title: "QR Asset Tracking", description: "Generate and scan QR codes for instant asset identification, status checks, and quick actions.", color: "from-primary to-info" },
  { icon: BarChart3, title: "Analytics", description: "Real-time dashboards with asset utilization, department performance, and trend analysis.", color: "from-info to-success" },
  { icon: FileText, title: "Reports", description: "Generate comprehensive reports for assets, borrowing, maintenance, and export to PDF, CSV, or Excel.", color: "from-success to-warning" },
  { icon: ScrollText, title: "Audit Logs", description: "Complete audit trail for every action including logins, asset changes, approvals, and permission updates.", color: "from-warning to-destructive" },
  { icon: Building2, title: "Department Management", description: "Organize assets and users by departments with independent budgets, managers, and reporting.", color: "from-destructive to-chart-1" },
  { icon: Shield, title: "Role-Based Permissions", description: "Four-tier role system from Platform Admin to Employee with granular access controls.", color: "from-chart-1 to-chart-3" },
  { icon: Globe, title: "Multi-Tenant Isolation", description: "Complete data isolation per company with unique codes, independent configurations, and secure boundaries.", color: "from-chart-2 to-chart-4" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border/60 bg-accent/30 text-xs font-medium text-text-secondary mb-4">
            <span className="text-primary">●</span> Features
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Everything you need to manage{" "}
            <span className="gradient-text">enterprise assets</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A comprehensive platform that covers every aspect of asset lifecycle
            management, from procurement to retirement.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className={cn(
                  "group relative rounded-xl border border-border/50 bg-card/50 p-6 transition-all duration-300",
                  "hover:border-primary/30 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/5",
                  "hover:-translate-y-1",
                  // Make first two cards span 2 columns on large screens for bento effect
                  index === 0 && "lg:col-span-2",
                  index === 3 && "lg:col-span-2",
                )}
              >
                {/* Gradient background glow on hover */}
                <div className={cn(
                  "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  "bg-gradient-to-br",
                  feature.color,
                  "blur-xl -z-10 scale-75"
                )} style={{ opacity: 0 }} />

                <div className={cn(
                  "inline-flex items-center justify-center w-10 h-10 rounded-lg mb-4",
                  "bg-gradient-to-br",
                  feature.color,
                  "bg-clip-padding"
                )} style={{ background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))` }}>
                  <div className={cn(
                    "flex items-center justify-center w-full h-full rounded-lg",
                    "bg-gradient-to-br opacity-10",
                    feature.color
                  )} />
                </div>

                {/* Icon with gradient */}
                <div className="relative mb-4">
                  <div className={cn(
                    "inline-flex items-center justify-center w-10 h-10 rounded-lg",
                    "bg-gradient-to-br",
                  )}>
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                </div>

                <h3 className="text-base font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
