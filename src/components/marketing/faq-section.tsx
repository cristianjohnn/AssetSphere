"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is AssetSphere?",
    answer:
      "AssetSphere is an enterprise-grade multi-tenant SaaS platform for comprehensive asset management. It enables organizations to centralize asset inventory, borrowing, reservations, maintenance scheduling, ticketing, support, and analytics — all through a secure, isolated environment for each company.",
  },
  {
    question: "How does Company Code login work?",
    answer:
      "Each company registered on AssetSphere receives a unique Company Code. When employees log in, they enter their Company Code along with their username/email and password. This ensures that authentication is scoped to the correct company and maintains complete data isolation between organizations.",
  },
  {
    question: "Can companies create departments?",
    answer:
      "Yes! Company Administrators can create and manage departments within their organization. Each department can have its own manager, members, assets, and budget tracking. Departments help organize assets and users for more efficient management and reporting.",
  },
  {
    question: "Is company data isolated?",
    answer:
      "Absolutely. AssetSphere uses a multi-tenant architecture with complete data isolation. Each company's data is stored separately using Row-Level Security (RLS) in PostgreSQL, ensuring that no company can ever access another company's information. This is a core security principle of the platform.",
  },
  {
    question: "Can reports be exported?",
    answer:
      "Yes. AssetSphere supports exporting reports in multiple formats including PDF, CSV, and Excel. You can generate reports for assets, borrowing history, reservations, maintenance records, tickets, user activities, and department performance metrics.",
  },
  {
    question: "What roles are available in AssetSphere?",
    answer:
      "AssetSphere provides four tiers of access: Platform Administrator (manages the entire platform), Company Administrator (manages a single company), Asset Manager (handles assets, approvals, and tickets), and Employee (views assets, submits requests, and creates tickets). Each role has carefully defined permissions.",
  },
  {
    question: "Does AssetSphere support QR code tracking?",
    answer:
      "Yes. Every asset can have a unique QR code generated automatically. Users can scan QR codes to instantly view asset details, check status, submit borrow requests, or create maintenance tickets — all from their mobile device.",
  },
  {
    question: "What kind of support is available?",
    answer:
      "Support depends on your plan: Starter includes email support, Professional includes priority support with faster response times, and Enterprise includes 24/7 dedicated support with a designated account manager. All plans include access to our comprehensive documentation and knowledge base.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-muted/30">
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
            <span className="text-primary">●</span> FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Frequently asked{" "}
            <span className="gradient-text">questions</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Everything you need to know about AssetSphere.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="rounded-xl border border-border/50 bg-card/50 px-6 data-[state=open]:bg-card data-[state=open]:border-primary/20 transition-all"
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-text-secondary leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
