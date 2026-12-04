"use client";

import Link from "next/link";
import { Bot, CheckCircle2, Code2, Compass, LayoutTemplate, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

const deliverySteps = [
    {
        number: "01",
        icon: Compass,
        title: "Discover",
        description:
            "We map your goals, users, workflows, constraints, and the outcomes that will define success.",
        deliverable: "Approved scope",
    },
    {
        number: "02",
        icon: LayoutTemplate,
        title: "Design",
        description:
            "We shape the UX, technical architecture, integrations, and automation plan before heavy development.",
        deliverable: "Blueprint & prototype",
    },
    {
        number: "03",
        icon: Code2,
        title: "Build",
        description:
            "We deliver working product increments, connected systems, and clear demonstrations throughout the build.",
        deliverable: "Working increments",
    },
    {
        number: "04",
        icon: Bot,
        title: "Validate",
        description:
            "We test functionality, security, AI behavior, edge cases, and human approvals before release.",
        deliverable: "Release-ready system",
    },
    {
        number: "05",
        icon: Rocket,
        title: "Launch & improve",
        description:
            "We deploy, monitor real usage, measure outcomes, and prioritize the next improvements with you.",
        deliverable: "Production release",
    },
];

const deliveryPrinciples = [
    "Weekly demos",
    "Clear ownership",
    "Secure delivery",
    "No black-box automation",
];

export const DeliveryProcess = () => {
    return (
        <section id="delivery" className="border-t border-[var(--ns-border)] py-20 md:py-24">
            <Container className="max-w-[1400px]">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-14 max-w-3xl text-center"
                >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400/90">
                        How we deliver
                    </span>
                    <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                        A clear path from requirement to release
                    </h2>
                    <p className="mt-3 text-base text-[#a8b2d1] md:text-lg">
                        Every engagement follows visible stages, practical deliverables, and shared
                        decisions—whether we are building a product or automating a workflow.
                    </p>
                </motion.div>

                <div className="relative">
                    <div
                        className="absolute left-[9%] right-[9%] top-9 hidden h-px bg-gradient-to-r from-violet-500/20 via-fuchsia-400/60 to-violet-500/20 xl:block"
                        aria-hidden
                    />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
                        {deliverySteps.map((step, index) => (
                            <motion.article
                                key={step.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.07 }}
                                className={`group relative rounded-2xl border border-white/[0.08] bg-[#141b2d] p-6 transition-all hover:-translate-y-1 hover:border-violet-400/35 ${
                                    index === deliverySteps.length - 1 ? "sm:col-span-2 xl:col-span-1" : ""
                                }`}
                            >
                                <div className="relative z-10 flex items-center justify-between">
                                    <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-violet-400/25 bg-[#0d1324] text-violet-300 shadow-[0_0_30px_rgba(139,92,246,0.12)] transition-colors group-hover:bg-violet-500/15">
                                        <step.icon className="h-7 w-7" aria-hidden />
                                    </div>
                                    <span className="text-sm font-bold tracking-[0.18em] text-violet-300/70">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-white">{step.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-[#a8b2d1]">
                                    {step.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs font-semibold text-violet-200">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden />
                                    {step.deliverable}
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-8 flex flex-col gap-6 rounded-2xl border border-violet-400/20 bg-gradient-to-r from-violet-500/[0.08] to-fuchsia-500/[0.05] p-6 md:flex-row md:items-center md:justify-between md:p-8"
                >
                    <div>
                        <h3 className="text-lg font-bold text-white">Built for visibility and control</h3>
                        <p className="mt-1 text-sm text-[#a8b2d1]">
                            You always know what is being built, why it matters, and what happens next.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        {deliveryPrinciples.map((principle) => (
                            <span
                                key={principle}
                                className="rounded-full border border-white/10 bg-[#0d1324]/80 px-3 py-1.5 text-xs font-semibold text-[#d7def7]"
                            >
                                {principle}
                            </span>
                        ))}
                    </div>

                    <Link
                        href="#contact"
                        className="shrink-0 text-sm font-semibold text-violet-300 transition-colors hover:text-fuchsia-300"
                    >
                        Start your project →
                    </Link>
                </motion.div>
            </Container>
        </section>
    );
};
