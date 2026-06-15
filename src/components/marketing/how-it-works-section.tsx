"use client";

import { motion } from "framer-motion";
import {
  MessageSquare, UserPlus, Hash, Building2,
  Users, Rocket, ArrowDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: MessageSquare,
    title: "Company Contacts AssetSphere",
    description: "Organizations reach out through our demo request or sales team to begin their journey.",
    color: "text-chart-1",
    bg: "bg-chart-1/10",
    border: "border-chart-1/20",
  },
  {
    icon: UserPlus,
    title: "Platform Admin Creates Company",
    description: "Our team provisions a new isolated company environment within the platform.",
    color: "text-chart-2",
    bg: "bg-chart-2/10",
    border: "border-chart-2/20",
  },
  {
    icon: Hash,
    title: "Unique Company Code Generated",
    description: "A secure, unique company code is generated for employee authentication.",
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    border: "border-chart-3/20",
  },
  {
    icon: Building2,
    title: "Company Admin Onboarded",
    description: "The designated company administrator receives their invitation and sets up their account.",
    color: "text-chart-4",
    bg: "bg-chart-4/10",
    border: "border-chart-4/20",
  },
  {
    icon: Users,
    title: "Departments & Users Created",
    description: "The admin configures departments, locations, and invites team members.",
    color: "text-chart-5",
    bg: "bg-chart-5/10",
    border: "border-chart-5/20",
  },
  {
    icon: Rocket,
    title: "Start Using AssetSphere",
    description: "Employees begin tracking assets, submitting requests, and creating tickets.",
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-muted/30">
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
            <span className="text-primary">●</span> How It Works
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Get started in{" "}
            <span className="gradient-text">six simple steps</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            From first contact to full deployment, we make onboarding seamless and fast.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-chart-4/30 to-success/50 hidden md:block" />

          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex gap-6 items-start"
                >
                  {/* Step number circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center border",
                      step.bg,
                      step.border,
                    )}>
                      <Icon className={cn("h-6 w-6", step.color)} />
                    </div>
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background border border-border flex items-center justify-center">
                      <span className="text-xs font-bold text-text-tertiary">{index + 1}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-semibold mb-1 text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow to next */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-8 -bottom-4 transform -translate-x-1/2 md:hidden">
                      <ArrowDown className="h-4 w-4 text-text-disabled" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
