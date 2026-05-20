"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

gsap.registerPlugin(ScrollTrigger);

const LOGOS = [
    {
        src: "/assets/client-logo/31bbde90-924a-466c-b664-8e6414d41326_rw_1200-300x300.webp",
        alt: "NASA",
    },
    {
        src: "/assets/client-logo/247d7349-e4f2-4092-b9b2-b6fd101d5667_rw_1200-300x300.webp",
        alt: "DreamWorks",
    },
    {
        src: "/assets/client-logo/0a286acb-8c41-4d5e-a447-2a1e2f7063e6_rw_1200-300x300.webp",
        alt: "Nintendo",
    },
    {
        src: "/assets/client-logo/adbba8c6-9057-4310-a6b8-316fecfb481d_rw_1200-300x300.webp",
        alt: "Walt Disney Company",
    },
    {
        src: "/assets/client-logo/c3045d2b-8140-4833-a96e-c94bd98bf18c_rw_1200-300x300.webp",
        alt: "Virgin",
    },
    {
        src: "/assets/client-logo/33c81c84-a983-4f96-aa98-3c508fd49d78_rw_1200-300x300.webp",
        alt: "Universal Creative",
    },
    {
        src: "/assets/client-logo/5e958418-fc42-4491-ac45-bbd5524f1628_rw_1200-300x300.webp",
        alt: "Warner Bros.",
    },
    {
        src: "/assets/client-logo/ef500026-65b1-45e2-961f-32180316ebd6_rw_1200-300x300.webp",
        alt: "Harry Potter",
    },
];

// Each entry: text parts, where accent:true renders in --primary red
const LINES = [
    {
        parts: [{ text: "FranknDesign's team has developed and", accent: false }],
    },
    {
        parts: [
            { text: "delivered projects for ", accent: false },
            { text: "World-Class", accent: true },
        ],
    },
    {
        parts: [
            { text: "Clients ", accent: true },
            { text: "by sticking to their core values.", accent: false },
        ],
    },
];

export default function Clients() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // ── Heading: mask wipe per line (mirrors WhyUs pattern) ──
            const lines =
                sectionRef.current?.querySelectorAll<HTMLElement>(".clients-line");
            lines?.forEach((line) => {
                const mask = line.querySelector<HTMLElement>(".clients-mask");
                if (!mask) return;
                gsap.fromTo(
                    mask,
                    { scaleX: 1, transformOrigin: "100% 50%" },
                    {
                        scaleX: 0,
                        duration: 0.8,
                        ease: "power3.inOut",
                        scrollTrigger: { trigger: line, start: "top 84%" },
                    }
                );
            });

            // ── Logo strip fade-up ───────────────────────────────────
            gsap.from(".clients-logos", {
                opacity: 0,
                y: 24,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: ".clients-logos", start: "top 90%" },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="clients-root">
            <div className="clients-container">

                {/* ── Heading ────────────────────────────────────── */}
                <div
                    className="clients-heading"
                    aria-label="FranknDesign's team has developed and delivered projects for World-Class Clients by sticking to their core values."
                >
                    {LINES.map((line, i) => (
                        <div key={i} className="clients-line" aria-hidden="true">
                            {line.parts.map((part, j) => (
                                <span
                                    key={j}
                                    className={part.accent ? "clients-accent" : undefined}
                                >
                                    {part.text}
                                </span>
                            ))}
                            <div className="clients-mask" />
                        </div>
                    ))}
                </div>

                {/* ── Logo Strip ─────────────────────────────────── */}
                <div className="clients-logos">
                    <div className="clients-slider-wrap">
                        <InfiniteSlider gap={80} duration={35} durationOnHover={70}>
                            {LOGOS.map((logo) => (
                                <img
                                    key={logo.alt}
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="clients-logo-img"
                                    loading="lazy"
                                    draggable={false}
                                />
                            ))}
                        </InfiniteSlider>
                    </div>
                </div>

            </div>
        </section>
    );
}
