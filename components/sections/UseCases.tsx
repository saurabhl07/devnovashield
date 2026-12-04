"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Bot, Lightbulb, Rocket, TrendingUp } from "lucide-react";

const useCases = [
    {
        title: "Validate the idea",
        description: "Rapid prototypes and user tests before you over-invest in the wrong build.",
        icon: Lightbulb,
    },
    {
        title: "Ship the MVP",
        description: "A tight scope, weekly demos, and a release your early adopters can use.",
        icon: Rocket,
    },
    {
        title: "Scale the platform",
        description: "Hardening, observability, and integration patterns as usage grows.",
        icon: TrendingUp,
    },
    {
        title: "Automate operations",
        description: "Custom AI workflows that connect your tools, reduce repetitive work, and preserve human oversight.",
        icon: Bot,
    },
];

export const UseCases = () => {
    return (
        <section id="use-cases" className="border-y border-white/[0.05] bg-[#0d1324]/75 py-20 md:py-24">
            <Container className="max-w-[1400px]">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-14"
                >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400/90">
                        Solutions
                    </span>
                    <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">Use cases</h2>
                    <p className="mt-3 text-[#a8b2d1] text-base md:text-lg">
                        How teams use dev.nova across the product lifecycle.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {useCases.map((uc, index) => (
                        <motion.div
                            key={uc.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.07 }}
                            className={`group relative overflow-hidden rounded-2xl border p-6 transition-all hover:-translate-y-1 ${
                                uc.title === "Automate operations"
                                    ? "border-cyan-400/20 bg-cyan-400/[0.05] hover:border-cyan-300/40"
                                    : "border-white/[0.06] bg-[#141b2d]/80 hover:border-violet-400/25"
                            }`}
                        >
                            <div
                                className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${
                                    uc.title === "Automate operations"
                                        ? "bg-cyan-400/10 text-cyan-300"
                                        : "bg-violet-500/10 text-violet-300"
                                }`}
                            >
                                <uc.icon className="h-5 w-5" aria-hidden />
                            </div>
                            <h4 className="text-lg font-bold text-white">{uc.title}</h4>
                            <p className="mt-2 text-sm text-[#a8b2d1] leading-relaxed">{uc.description}</p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};
