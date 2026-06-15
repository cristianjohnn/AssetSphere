"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const words = ["Assets", "Requests", "Maintenance", "Support"];

function AnimatedWord({
  word,
  index,
}: {
  word: string;
  index: number;
}) {
  return (
    <motion.span
      key={word}
      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        duration: 0.6,
        delay: 0.8 + index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="inline-block"
    >
      {word}
      {index < words.length - 1 && ",\u00A0"}
    </motion.span>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/60 bg-accent/30 backdrop-blur-sm mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-xs font-medium text-text-secondary">
              Now available for Enterprise — v2.0
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            <span className="block text-foreground">Manage{" "}</span>
            <span className="gradient-text">
              {words.map((word, i) => (
                <AnimatedWord key={word} word={word} index={i} />
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="block text-foreground mt-2"
            >
              in One Platform
            </motion.span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            AssetSphere helps organizations centralize asset inventory, borrowing,
            reservations, maintenance, ticketing, support, and analytics through a
            secure multi-tenant enterprise platform.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="xl" className="group glow-md w-full sm:w-auto" asChild>
              <Link href="#contact">
                Request Demo
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="group w-full sm:w-auto"
              asChild
            >
              <Link href="/auth/login">
                <Play className="mr-2 h-4 w-4" />
                Sign In
              </Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto"
          >
            {[
              { value: "500+", label: "Companies" },
              { value: "2M+", label: "Assets Tracked" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-text-secondary mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
          className="relative mt-20 max-w-5xl mx-auto"
        >
          {/* Glow behind preview */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-chart-4/10 to-chart-1/20 rounded-2xl blur-2xl opacity-50" />

          <div className="relative rounded-xl overflow-hidden border border-border/50 bg-card shadow-2xl">
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border/50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/80" />
                <div className="w-3 h-3 rounded-full bg-warning/80" />
                <div className="w-3 h-3 rounded-full bg-success/80" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-md bg-background/50 text-xs text-text-tertiary font-mono">
                  app.assetsphere.io/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard Mockup */}
            <div className="p-6 bg-background/50">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="h-5 w-32 bg-foreground/10 rounded animate-pulse" />
                  <div className="h-3 w-48 bg-foreground/5 rounded mt-2" />
                </div>
                <div className="flex gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10" />
                  <div className="h-8 w-8 rounded-lg bg-primary/10" />
                  <div className="h-8 w-24 rounded-lg bg-primary/20" />
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Total Assets", value: "1,247", color: "bg-primary/10 border-primary/20" },
                  { label: "Available", value: "842", color: "bg-success/10 border-success/20" },
                  { label: "Borrowed", value: "183", color: "bg-info/10 border-info/20" },
                  { label: "Maintenance", value: "45", color: "bg-warning/10 border-warning/20" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`rounded-lg border p-4 ${stat.color}`}
                  >
                    <div className="text-xs text-text-secondary">{stat.label}</div>
                    <div className="text-xl font-bold mt-1 text-foreground">{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Chart area + Table */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 rounded-lg border border-border/50 bg-card/50 p-4">
                  <div className="h-3 w-24 bg-foreground/10 rounded mb-4" />
                  {/* Chart bars */}
                  <div className="flex items-end gap-2 h-32">
                    {[40, 65, 45, 80, 55, 70, 60, 75, 50, 85, 65, 90].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.5, delay: 1.6 + i * 0.05 }}
                        className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-primary/80 min-w-0"
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border border-border/50 bg-card/50 p-4">
                  <div className="h-3 w-20 bg-foreground/10 rounded mb-4" />
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="h-6 w-6 rounded-full bg-primary/10" />
                        <div className="flex-1">
                          <div className="h-2.5 w-full bg-foreground/5 rounded" />
                          <div className="h-2 w-2/3 bg-foreground/3 rounded mt-1.5" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
