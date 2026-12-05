"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import { Container } from "@/components/ui/container";

type PortfolioApp = {
    kind: "app" | "website";
    name: string;
    folder: string;
    category: string;
    summary: string;
    accent: string;
    badge: string;
    highlights: string[];
    stack: string[];
    images: string[];
    externalUrl?: string;
    externalLabel?: string;
};

const portfolioApps: PortfolioApp[] = [
    {
        kind: "app",
        name: "FynX",
        folder: "fynX",
        category: "Crypto news application",
        summary:
            "A modern crypto news app concept with real-time feeds, curated market intelligence, and clean mobile-first reading experiences.",
        accent: "from-amber-400 via-orange-500 to-pink-500",
        badge: "Web + Mobile",
        highlights: ["Live news aggregation", "Watchlists & alerts", "Clean investor UX"],
        stack: ["React", "TypeScript", "Flutter", "Kafka", "Docker", "Node.js", "PostgreSQL"],
        images: [
            "/portfolio/fynx/01.png",
            "/portfolio/fynx/02.png",
            "/portfolio/fynx/03.png",
            "/portfolio/fynx/04.png",
        ],
    },
    {
        kind: "app",
        name: "Pettoo.",
        folder: "pettoo",
        category: "Pet ecommerce application",
        summary:
            "A pet care commerce platform demo with product discovery, checkout flows, inventory management, and a delightful consumer experience.",
        accent: "from-emerald-400 via-teal-500 to-cyan-500",
        badge: "Commerce Platform",
        highlights: ["Catalog & cart flows", "Inventory sync", "Order management"],
        stack: ["React", "TypeScript", "Java", "Docker", "Redis", "MySQL", "REST APIs"],
        images: [
            "/portfolio/pettoo/01.png",
            "/portfolio/pettoo/02.png",
            "/portfolio/pettoo/03.png",
        ],
    },
    {
        kind: "app",
        name: "Equinox Application",
        folder: "equinox",
        category: "SEBI-registered RA analysis tool",
        summary:
            "An advisory analytics platform concept for research workflows, insight dashboards, signal tracking, and compliance-aware reporting.",
        accent: "from-violet-400 via-fuchsia-500 to-indigo-500",
        badge: "Fintech Intelligence",
        highlights: ["Research dashboards", "Signal analysis", "Compliance-friendly reports"],
        stack: ["Java", "TypeScript", "React", "Kafka", "Docker", "Python", "AWS"],
        images: [
            "/portfolio/equinox/01.jpg",
            "/portfolio/equinox/02.jpg",
            "/portfolio/equinox/03.jpg",
        ],
    },
    {
        kind: "app",
        name: "Dristi Fashions",
        folder: "dristi",
        category: "Fashion ecommerce application",
        summary:
            "A mobile shopping experience for discovering ethnic and western fashion across women’s, men’s, and kids’ collections.",
        accent: "from-blue-700 via-indigo-800 to-amber-500",
        badge: "Android Commerce",
        highlights: ["Family fashion catalog", "Product discovery & filters", "Google Play delivery"],
        stack: ["Android", "E-commerce", "Mobile UX", "API Integrations"],
        images: [
            "/portfolio/dristi/01.png",
            "/portfolio/dristi/02.png",
            "/portfolio/dristi/03.png",
            "/portfolio/dristi/04.png",
            "/portfolio/dristi/05.png",
        ],
        externalUrl: "https://play.google.com/store/apps/details?id=com.dristifashions.app",
        externalLabel: "View on Google Play",
    },
    {
        kind: "app",
        name: "Chart N Trade Academy",
        folder: "cnt-academy-app",
        category: "Trading education application",
        summary:
            "A mobile learning platform for trading education, free market videos, structured courses, programs, and expert mentorship.",
        accent: "from-blue-700 via-indigo-800 to-amber-400",
        badge: "Android Learning",
        highlights: [
            "Free market-learning videos",
            "Courses & structured programs",
            "Expert mentorship",
        ],
        stack: ["Android", "EdTech", "Video Learning", "Course Platform"],
        images: [
            "/portfolio/cnt-academy-app/01.png",
            "/portfolio/cnt-academy-app/02.png",
            "/portfolio/cnt-academy-app/03.png",
            "/portfolio/cnt-academy-app/04.png",
            "/portfolio/cnt-academy-app/05.png",
            "/portfolio/cnt-academy-app/06.png",
        ],
        externalUrl: "https://play.google.com/store/apps/details?id=com.cntacademy.app",
        externalLabel: "View on Google Play",
    },
    {
        kind: "website",
        name: "CNT Academy",
        folder: "cntacademy",
        category: "Trading education platform",
        summary:
            "A structured learning website for practical trading courses, stock-market education, programs, and mentorship.",
        accent: "from-amber-300 via-emerald-400 to-cyan-500",
        badge: "Education Website",
        highlights: ["Course discovery", "Programs & mentorship", "Responsive learning experience"],
        stack: ["Web Platform", "Education", "Responsive UX", "Course Discovery"],
        images: ["/portfolio/cntacademy/desktop.png"],
        externalUrl: "https://cntacademy.com/",
        externalLabel: "Visit live website",
    },
    {
        kind: "website",
        name: "Equinox Research",
        folder: "equinox-web",
        category: "Financial advisory platform",
        summary:
            "A professional advisory website bringing together investor education, communities, research services, and client access.",
        accent: "from-emerald-500 via-teal-700 to-amber-400",
        badge: "Advisory Website",
        highlights: ["Advisory information", "Courses & communities", "Client-focused responsive UX"],
        stack: ["Web Platform", "Fintech", "Responsive UX", "Client Portal"],
        images: ["/portfolio/equinox-web/desktop.png"],
        externalUrl: "https://www.equinoxresearch.in/",
        externalLabel: "Visit live website",
    },
];

const modernStack = [
    "React",
    "Next.js",
    "TypeScript",
    "Flutter",
    "Java",
    "Kafka",
    "Docker",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Redis",
    "AWS",
    "CI/CD",
    "API Integrations",
];

export const Portfolio = () => {
    const [activeKind, setActiveKind] = useState<PortfolioApp["kind"]>("app");
    const [activeFolder, setActiveFolder] = useState<string | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const activeApp = useMemo(
        () => portfolioApps.find((app) => app.folder === activeFolder) ?? null,
        [activeFolder]
    );

    const activeImages = activeApp?.images ?? [];
    const visibleProjects = portfolioApps.filter((app) => app.kind === activeKind);

    const openProject = (folder: string) => {
        setActiveFolder(folder);
        setActiveIndex(0);
    };

    const closeProject = () => {
        setActiveFolder(null);
        setActiveIndex(0);
    };

    const showPrevious = () => {
        if (activeImages.length === 0) {
            return;
        }
        setActiveIndex((current) => (current - 1 + activeImages.length) % activeImages.length);
    };

    const showNext = () => {
        if (activeImages.length === 0) {
            return;
        }
        setActiveIndex((current) => (current + 1) % activeImages.length);
    };

    return (
        <section id="portfolio" className="border-t border-[var(--ns-border)] bg-[#070b1a]/80 py-20 md:py-24">
            <Container className="max-w-[1400px]">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-14 max-w-3xl text-center"
                >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400/90">
                        Developer team portfolio
                    </span>
                    <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                        Products and websites built for real users
                    </h2>
                    <p className="mt-3 text-base text-[#a8b2d1] md:text-lg">
                        Explore mobile products and live web experiences through fast, optimized
                        project previews.
                    </p>
                </motion.div>

                <div
                    className="mx-auto mb-8 flex w-fit rounded-full border border-white/10 bg-white/[0.04] p-1"
                    role="tablist"
                    aria-label="Portfolio type"
                >
                    {(["app", "website"] as const).map((kind) => (
                        <button
                            key={kind}
                            type="button"
                            role="tab"
                            aria-selected={activeKind === kind}
                            onClick={() => {
                                setActiveKind(kind);
                                closeProject();
                            }}
                            className={`rounded-full px-6 py-2.5 text-sm font-semibold capitalize transition-colors ${
                                activeKind === kind
                                    ? "bg-violet-500 text-white shadow-lg shadow-violet-950/30"
                                    : "text-[#a8b2d1] hover:text-white"
                            }`}
                        >
                            {kind === "app" ? "Apps" : "Websites"}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-6">
                    {visibleProjects.map((app, index) => {
                        const images = app.images;
                        const previewImage = images[0];

                        return (
                            <motion.div
                                key={app.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.08 }}
                                className={
                                    app.kind === "website"
                                        ? "xl:col-span-3"
                                        : `xl:col-span-2 ${
                                              visibleProjects.length % 3 === 2 &&
                                              index === visibleProjects.length - 2
                                                  ? "xl:col-start-2"
                                                  : ""
                                          }`
                                }
                            >
                                <button
                                    type="button"
                                    onClick={() => openProject(app.folder)}
                                    className="group block w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[#141b2d] text-left shadow-[0_6px_28px_rgba(0,0,0,0.35)] transition-all hover:-translate-y-1 hover:border-violet-400/35"
                                >
                                    <div className="relative h-60 overflow-hidden md:h-64">
                                        {previewImage ? (
                                            <>
                                                <Image
                                                    src={previewImage}
                                                    alt={`${app.name} preview`}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-[#0a0e27]/30 to-transparent" />
                                            </>
                                        ) : (
                                            <>
                                                <div className={`absolute inset-0 bg-gradient-to-br ${app.accent}`} />
                                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(10,14,39,0.45),transparent_40%)]" />
                                            </>
                                        )}

                                        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                                            <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm">
                                                {app.badge}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-full border border-violet-300/30 bg-[#0a0e27]/70 px-3 py-1 text-xs font-medium text-violet-100 backdrop-blur-sm">
                                                Open gallery
                                                <ExternalLink className="h-3.5 w-3.5" />
                                            </span>
                                        </div>

                                        <div className="absolute inset-x-0 bottom-0 p-5">
                                            <p className="text-sm font-medium text-white/75">{app.category}</p>
                                            <h3 className="mt-1 text-3xl font-extrabold text-white">
                                                {app.name}
                                            </h3>
                                            <p className="mt-2 text-sm text-white/80">
                                                {images.length > 0
                                                    ? app.kind === "website"
                                                        ? "Live website preview"
                                                        : `${images.length} screenshot${images.length > 1 ? "s" : ""} available`
                                                    : `Drop images into assets/${app.folder}`}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <p className="text-sm leading-relaxed text-[#a8b2d1]">{app.summary}</p>

                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {app.stack.map((item) => (
                                                <span
                                                    key={`${app.name}-${item}`}
                                                    className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-100"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-6 space-y-2">
                                            {app.highlights.map((point) => (
                                                <div
                                                    key={`${app.name}-${point}`}
                                                    className="flex items-center gap-2 text-sm text-white/90"
                                                >
                                                    <span className="h-2 w-2 rounded-full bg-violet-400" />
                                                    <span>{point}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </button>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="mt-10 rounded-3xl border border-white/[0.08] bg-[#101729] p-7 md:p-8"
                >
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div className="max-w-2xl">
                            <h3 className="text-2xl font-bold text-white">Built with modern software stacks</h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#a8b2d1] md:text-base">
                                From frontend apps to backend systems and mobile delivery, we assemble
                                the right mix of technologies for speed, scale, and long-term
                                maintainability.
                            </p>
                        </div>

                        <Link
                            href="#contact"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-fuchsia-300"
                        >
                            Discuss your product idea
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                        {modernStack.map((item) => (
                            <span
                                key={item}
                                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-[#d7def7]"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </Container>

            {activeApp ? (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
                    <div className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0d1324] shadow-2xl">
                        <button
                            type="button"
                            onClick={closeProject}
                            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0a0e27]/80 text-white transition-colors hover:border-violet-400/35 hover:text-violet-200"
                            aria-label="Close portfolio gallery"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_420px]">
                            <div className="relative min-h-[320px] bg-[#050814]">
                                {activeImages.length > 0 ? (
                                    <>
                                        <Image
                                            src={activeImages[activeIndex]}
                                            alt={`${activeApp.name} screenshot ${activeIndex + 1}`}
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 65vw"
                                            className="object-contain"
                                        />
                                        {activeImages.length > 1 ? (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={showPrevious}
                                                    className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0a0e27]/80 text-white transition-colors hover:border-violet-400/35 hover:text-violet-200"
                                                    aria-label="Previous image"
                                                >
                                                    <ArrowLeft className="h-5 w-5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={showNext}
                                                    className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0a0e27]/80 text-white transition-colors hover:border-violet-400/35 hover:text-violet-200"
                                                    aria-label="Next image"
                                                >
                                                    <ArrowRight className="h-5 w-5" />
                                                </button>
                                            </>
                                        ) : null}
                                    </>
                                ) : (
                                    <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-2 p-8 text-center">
                                        <p className="text-lg font-semibold text-white">Preview temporarily unavailable</p>
                                        <p className="max-w-sm text-sm leading-relaxed text-[#a8b2d1]">
                                            The project details are still available while we restore the visual preview.
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="flex max-h-[90vh] flex-col overflow-y-auto border-t border-white/10 p-6 lg:border-l lg:border-t-0">
                                <span className="w-fit rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-100">
                                    {activeApp.badge}
                                </span>
                                <h3 className="mt-4 text-3xl font-bold text-white">{activeApp.name}</h3>
                                <p className="mt-1 text-sm text-violet-200/80">{activeApp.category}</p>
                                <p className="mt-4 text-sm leading-relaxed text-[#a8b2d1]">
                                    {activeApp.summary}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {activeApp.stack.map((item) => (
                                        <span
                                            key={`${activeApp.name}-${item}`}
                                            className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-100"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-6 space-y-2">
                                    {activeApp.highlights.map((point) => (
                                        <div
                                            key={`${activeApp.name}-${point}`}
                                            className="flex items-center gap-2 text-sm text-white/90"
                                        >
                                            <span className="h-2 w-2 rounded-full bg-violet-400" />
                                            <span>{point}</span>
                                        </div>
                                    ))}
                                </div>

                                {activeApp.externalUrl ? (
                                    <Link
                                        href={activeApp.externalUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-100 transition-colors hover:border-violet-300/60 hover:bg-violet-500/20"
                                    >
                                        {activeApp.externalLabel ?? "Visit project"}
                                        <ExternalLink className="h-4 w-4" />
                                    </Link>
                                ) : null}

                                {activeImages.length > 1 ? (
                                    <div className="mt-6 grid grid-cols-3 gap-3">
                                        {activeImages.map((image, imageIndex) => (
                                            <button
                                                key={image}
                                                type="button"
                                                onClick={() => setActiveIndex(imageIndex)}
                                                className={`relative h-20 overflow-hidden rounded-2xl border ${
                                                    imageIndex === activeIndex
                                                        ? "border-violet-400/60"
                                                        : "border-white/10"
                                                }`}
                                            >
                                                <Image
                                                    src={image}
                                                    alt={`${activeApp.name} thumbnail ${imageIndex + 1}`}
                                                    fill
                                                    sizes="160px"
                                                    className="object-cover"
                                                />
                                            </button>
                                        ))}
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </section>
    );
};
