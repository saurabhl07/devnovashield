"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { ArrowRight, Blocks, Bot, Compass, GitBranch, MonitorSmartphone, Plug } from "lucide-react";

const services = [
    {
        id: "discovery",
        title: "Product discovery & PRDs",
        description:
            "Workshops, user journeys, and crisp requirements so engineering starts with clarity.",
        tag: "Strategy",
        icon: Compass,
    },
    {
        id: "mvp",
        title: "MVP design & build",
        description:
            "End-to-end delivery — UX, APIs, and deployable software you can put in users’ hands.",
        tag: "Build",
        icon: Blocks,
    },
    {
        id: "ai-automation",
        title: "AI automation & agents",
        description:
            "Custom workflows, copilots, and intelligent agents designed around your processes, data, tools, and approval rules.",
        tag: "AI Systems",
        icon: Bot,
    },
    {
        id: "platform",
        title: "Platform & integrations",
        description:
            "Scalable foundations, third-party APIs, and developer tooling that stays maintainable.",
        tag: "Systems",
        icon: Plug,
    },
    {
        id: "dx",
        title: "Developer experience",
        description:
            "Docs, CI/CD, previews, and standards so your team ships confidently after handoff.",
        tag: "Enablement",
        icon: GitBranch,
    },
    {
        id: "web-commerce",
        title: "Websites & commerce",
        description:
            "High-quality marketing sites, customer portals, and ecommerce experiences designed to convert and scale.",
        tag: "Digital Experience",
        icon: MonitorSmartphone,
    },
];

export const Services = () => {
    return (
        <section id="summary" className="border-t border-[var(--ns-border)] bg-[#0d1225]/55 py-20 md:py-24">
            <Container className="max-w-[1400px]">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-14"
                >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400/90">
                        What we offer
                    </span>
                    <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">Core services</h2>
                    <p className="mt-3 text-[#a8b2d1] text-base md:text-lg">
                        Focused development offerings to take you from idea validation to production-ready
                        product.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
                    {services.map((service, index) => (
                        <motion.article
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                            className={`group relative overflow-hidden rounded-2xl border p-8 transition-all hover:-translate-y-1 ${
                                service.id === "ai-automation"
                                    ? "border-cyan-400/25 bg-gradient-to-br from-cyan-400/[0.09] via-[#141b2d] to-violet-500/[0.08] hover:border-cyan-300/45"
                                    : "border-white/[0.07] bg-[#141b2d]/90 hover:border-violet-400/30"
                            }`}
                        >
                            <div className="flex items-start gap-4">
                                <div
                                    className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border ${
                                        service.id === "ai-automation"
                                            ? "border-cyan-300/25 bg-cyan-400/10 text-cyan-300"
                                            : "border-violet-500/20 bg-violet-500/10 text-violet-300"
                                    }`}
                                >
                                    <service.icon className="h-6 w-6" aria-hidden />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span
                                        className={`text-xs font-semibold uppercase tracking-wider ${
                                            service.id === "ai-automation" ? "text-cyan-300" : "text-violet-300/90"
                                        }`}
                                    >
                                        {service.tag}
                                    </span>
                                    <h3 className="mt-1 text-xl font-bold text-white group-hover:text-violet-200 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="mt-2 text-[#a8b2d1] text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            </div>
                            <Link
                                href="#contact"
                                className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                                    service.id === "ai-automation"
                                        ? "text-cyan-300 hover:text-cyan-200"
                                        : "text-violet-300 hover:text-fuchsia-300"
                                }`}
                            >
                                Start a conversation
                                <ArrowRight className="h-4 w-4" aria-hidden />
                            </Link>
                        </motion.article>
                    ))}
                </div>
            </Container>
        </section>
    );
};
