"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
    {
        n: "01",
        name: "Design",
        items: [
            { text: "Themed Entertainment" },
            { text: "Hospitality Design" },
            { text: "Master Planning" },
            { text: "Conceptual Visualization" },
            { text: "Installation Design" },
        ],
    },
    {
        n: "02",
        name: "Production",
        items: [
            { text: "Design Development" },
            { text: "Schematic Design" },
            { text: "Construction Documents" },
            { text: "Shop Drawings" },
            { text: "Existing Conditions Survey" },
            { text: "Technology Systems Integration", accent: true },
        ],
    },
    {
        n: "03",
        name: "Project Leadership",
        items: [
            { text: "Project Management" },
            { text: "Production Management" },
            { text: "Client Representation" },
            { text: "Cross-Disciplinary Coordination" },
            { text: "Creative Direction" },
        ],
    },
    {
        n: "04",
        name: "Process Implementation",
        items: [
            { text: "BIM Management" },
            { text: "BIM Support & Training" },
            { text: "BIM Standards Development" },
            { text: "Clash Detection", accent: true },
            { text: "Design & Document Review" },
            { text: "Field Installation Supervision" },
        ],
    },
    {
        n: "05",
        name: "Strategic Planning",
        items: [
            { text: "Integration Planning" },
            { text: "Talent & Resource Management" },
            { text: "Process Assessment" },
            { text: "Subject Matter Expert Counsel", accent: true },
            { text: "Interoperability Strategy", accent: true },
        ],
    },
    {
        n: "06",
        name: "Visualization",
        items: [
            { text: "Real-Time Rendering" },
            { text: "Animation & Animatics" },
            { text: "Marketing Visualization" },
            { text: "On-Site Art Direction", accent: true },
            { text: "Previsualization" },
        ],
    },
];

export default function Services() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // ── Label ────────────────────────────────────────
            gsap.from(".svc-label", {
                opacity: 0,
                x: -18,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: { trigger: ".svc-label", start: "top 84%" },
            });

            // ── Heading word reveal ──────────────────────────
            const split = new SplitType(".svc-heading", { types: "words" });
            if (split.words) {
                split.words.forEach((word) => {
                    const p = word.parentElement;
                    if (p) {
                        p.style.overflow = "hidden";
                        p.style.display = "inline-block";
                        p.style.verticalAlign = "top";
                    }
                });
                gsap.from(split.words, {
                    yPercent: 110,
                    stagger: 0.04,
                    duration: 0.85,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".svc-heading", start: "top 84%" },
                });
            }

            // ── Body text ────────────────────────────────────
            gsap.from(".svc-body", {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: { trigger: ".svc-body", start: "top 86%" },
            });

            // ── Cards staggered reveal ───────────────────────
            gsap.from(".svc-card", {
                opacity: 0,
                y: 36,
                stagger: 0.08,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: { trigger: ".svc-grid", start: "top 82%" },
            });

            // ── Card numbers count up ────────────────────────
            gsap.from(".svc-n", {
                opacity: 0,
                scale: 0.8,
                stagger: 0.08,
                duration: 0.6,
                ease: "power3.out",
                scrollTrigger: { trigger: ".svc-grid", start: "top 82%" },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="svc-root" id="services">
            <div className="svc-container">

                {/* ── Header ──────────────────────────────── */}
                <div className="svc-header">
                    <div className="svc-label">
                        <span className="svc-label-dash" />
                        What We Do
                    </div>
                    <h2 className="svc-heading">
                        Full Spectrum<br />Design Services
                    </h2>
                    <p className="svc-body">
                        FrankNDesign facilitates effective and efficient collaboration
                        amongst all disciplines, enhances coordination, forecasts issues,
                        and presents virtual time and money saving solutions before and
                        during construction.
                    </p>
                </div>

                {/* ── Grid ────────────────────────────────── */}
                <div className="svc-grid">
                    {SERVICES.map((svc) => (
                        <div key={svc.n} className="svc-card">
                            <div className="svc-n">{svc.n}</div>
                            <div className="svc-name">{svc.name}</div>
                            <ul className="svc-items">
                                {svc.items.map((item, j) => (
                                    <li
                                        key={j}
                                        className={item.accent ? "svc-item svc-item--accent" : "svc-item"}
                                    >
                                        {item.text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
