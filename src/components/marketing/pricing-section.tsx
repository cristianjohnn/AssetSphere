"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/user/month",
    description: "For small teams getting started with asset management.",
    features: [
      "Up to 500 assets",
      "5 departments",
      "Basic reporting",
      "Email support",
      "QR code tracking",
      "Asset borrowing",
      "Basic ticketing",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/user/month",
    description: "For growing organizations with advanced needs.",
    features: [
      "Up to 5,000 assets",
      "Unlimited departments",
      "Advanced analytics",
      "Priority support",
      "QR & barcode tracking",
      "Reservations system",
      "Full ticketing with SLA",
      "Audit logs",
      "PDF/CSV/Excel exports",
      "Custom categories",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large enterprises with custom requirements.",
    features: [
      "Unlimited assets",
      "Unlimited departments",
      "Custom dashboards",
      "24/7 dedicated support",
      "SSO integration",
      "API access",
      "Custom integrations",
      "Advanced RBAC",
      "Data migration support",
      "On-premise option",
      "SLA guarantee",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32">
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
            <span className="text-primary">●</span> Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Simple, transparent{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Choose the plan that fits your organization. All plans include a 14-day free trial.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative rounded-2xl p-8 flex flex-col",
                plan.popular
                  ? "border-2 border-primary/50 bg-card shadow-xl shadow-primary/5 scale-105 z-10"
                  : "border border-border/50 bg-card/50"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-text-tertiary">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm text-text-secondary">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "default" : "outline"}
                size="lg"
                className={cn(
                  "w-full",
                  plan.popular && "glow-sm"
                )}
                asChild
              >
                <Link href={plan.name === "Enterprise" ? "#contact" : "/auth/login"}>
                  {plan.cta}
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
