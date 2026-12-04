"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Bot, Layers, ShieldCheck, Zap } from "lucide-react";

const pillars = [
    {
        icon: Layers,
        title: "Designed around your workflow",
        description:
            "We map the people, decisions, data, and exceptions in your current process before choosing what AI should automate.",
    },
    {
        icon: Zap,
        title: "Connected across your tools",
        description:
            "Automations can connect your CRM, support desk, documents, email, internal systems, and third-party APIs.",
    },
    {
        icon: ShieldCheck,
        title: "Controlled and production-ready",
        description:
            "Human approvals, audit trails, permissions, monitoring, and secure fallbacks keep important decisions under control.",
    },
];

export const AiFirstApproach = () => {
    return (
        <section
            id="ai-first"
            className="relative border-t border-[var(--ns-border)] bg-gradient-to-b from-[#0a0e27] to-[#080c1f] py-16 md:py-24 overflow-hidden"
        >
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute right-0 top-1/2 h-[min(420px,70vw)] w-[min(420px,70vw)] -translate-y-1/2 translate-x-1/4 rounded-full bg-cyan-500/10 blur-[100px]" />
            </div>

            <Container className="relative z-10 max-w-[1400px]">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1.5 text-sm font-medium text-cyan-200">
                            <Bot className="h-4 w-4 shrink-0" aria-hidden />
                            Custom AI automation
                        </div>

                        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-[2.35rem] leading-[1.15]">
                            AI automation built around{" "}
                            <span className="bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                                your business
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#a8b2d1]">
                            Every business works differently. We design AI-powered workflows, agents, and
                            internal copilots around your team&apos;s actual requirements instead of forcing a
                            generic automation template onto your process.
                        </p>

                        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a8b2d1]/90">
                            From document processing and support triage to reporting, lead operations, and
                            knowledge assistants, we integrate AI where it creates measurable value while
                            keeping people in control where judgment matters.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.08 }}
                        className="flex flex-col gap-4"
                    >
                        {pillars.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, x: 12 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 + index * 0.06 }}
                                className="group rounded-2xl border border-white/[0.08] bg-[#141b2d] p-5 md:p-6 transition-colors hover:border-violet-500/35"
                            >
                                <div className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300 transition-colors group-hover:bg-violet-500/15">
                                        <item.icon className="h-6 w-6" aria-hidden />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{item.title}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-[#a8b2d1]">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </Container>
        </section>
    );
};
