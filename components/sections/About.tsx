"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
    { value: 20, suffix: "+", label: "Years Combined Experience" },
    { value: 50, suffix: "+", label: "Projects Delivered" },
    { value: 3,  suffix: "",  label: "Industry Awards" },
    { value: 100, suffix: "%", label: "On-Time Coordination" },
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // ── Stat items reveal ────────────────────────────
            gsap.from(".about-stat-item", {
                opacity: 0,
                y: 22,
                stagger: 0.09,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: { trigger: ".about-stats", start: "top 90%" },
            });

            // ── Animated counters ────────────────────────────
            STATS.forEach((stat, i) => {
                const el = sectionRef.current?.querySelector<HTMLElement>(
                    `[data-stat="${i}"]`
                );
                if (!el) return;
                const obj = { val: 0 };
                gsap.to(obj, {
                    val: stat.value,
                    duration: 2,
                    ease: "power2.out",
                    scrollTrigger: { trigger: ".about-stats", start: "top 88%" },
                    onUpdate() {
                        el.textContent = Math.round(obj.val) + stat.suffix;
                    },
                });
            });

            // ── Label slide-in ───────────────────────────────
            gsap.from(".about-label", {
                opacity: 0,
                x: -18,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: { trigger: ".about-copy", start: "top 82%" },
            });

            // ── Heading word reveal (SplitType) ──────────────
            const split = new SplitType(".about-heading", { types: "words" });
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
                    stagger: 0.045,
                    duration: 0.85,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".about-heading", start: "top 82%" },
                });
            }

            // ── Divider draw ─────────────────────────────────
            gsap.from(".about-divider", {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1,
                ease: "power3.inOut",
                scrollTrigger: { trigger: ".about-heading", start: "top 76%" },
            });

            // ── Body paragraphs & CTA ────────────────────────
            gsap.from(".about-body, .about-action", {
                opacity: 0,
                y: 26,
                stagger: 0.13,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: { trigger: ".about-body", start: "top 84%" },
            });

            // ── Image: red curtain wipe + zoom-out reveal ────
            const imgTl = gsap.timeline({
                scrollTrigger: { trigger: ".about-img-wrap", start: "top 80%" },
            });

            imgTl
                .fromTo(
                    ".about-img-curtain",
                    { scaleX: 1, transformOrigin: "right center" },
                    { scaleX: 0, duration: 1.1, ease: "power4.inOut" }
                )
                .fromTo(
                    ".about-img-inner",
                    { scale: 1.12 },
                    { scale: 1, duration: 1.4, ease: "power3.out" },
                    0
                );

            // ── Floating badge pop-in ────────────────────────
            gsap.from(".about-badge", {
                opacity: 0,
                scale: 0.78,
                y: 18,
                duration: 0.85,
                ease: "back.out(1.6)",
                delay: 0.45,
                scrollTrigger: { trigger: ".about-img-wrap", start: "top 78%" },
            });

            // ── Subtle scroll parallax on image ─────────────
            gsap.to(".about-img-inner", {
                yPercent: -7,
                ease: "none",
                scrollTrigger: {
                    trigger: ".about-img-wrap",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="about-root">

            {/* ── Stats Bar ──────────────────────────────────── */}
            <div className="about-stats">
                <div className="about-stats-inner">
                    {STATS.map((stat, i) => (
                        <div key={i} className="about-stat-item">
                            <span className="about-stat-num" data-stat={i}>
                                {stat.value}{stat.suffix}
                            </span>
                            <span className="about-stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Main Content ──────────────────────────────── */}
            <div className="about-container">
                <div className="about-grid">

                    {/* Left: Copy */}
                    <div className="about-copy">
                        <div className="about-label">
                            <span className="about-label-dash" />
                            About FranknDesign
                        </div>

                        <h2 className="about-heading">
                            We Build the Blueprint for{" "}
                            <span className="about-accent">Wonder</span>
                        </h2>

                        <div className="about-divider" />

                        <p className="about-body">
                            We create{" "}
                            <strong>
                                collaborative, comprehensive, multipurpose 3D models
                                and documentation
                            </strong>{" "}
                            that bring your ideas to life. Our detailed,
                            information-rich content aids architects, engineers, and
                            general contractors in understanding the creative design
                            intent.
                        </p>
                        <p className="about-body">
                            Our integrated models allow teams to assess a concept
                            from multiple perspectives and{" "}
                            <strong>
                                anticipate issues before anything is ever built.
                            </strong>
                        </p>

                        <div className="about-action">
                            <a href="#contact" className="about-btn">
                                Start a Project
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    width="18"
                                    height="18"
                                >
                                    <path
                                        fill="currentColor"
                                        d="m20.78 12.531-6.75 6.75a.75.75 0 1 1-1.06-1.061l5.47-5.47H3.75a.75.75 0 1 1 0-1.5h14.69l-5.47-5.469a.75.75 0 1 1 1.06-1.061l6.75 6.75a.75.75 0 0 1 0 1.061"
                                    />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right: Image */}
                    <div className="about-img-wrap">
                        <div className="about-img-curtain" />
                        <div className="about-img-inner">
                            <Image
                                src="/assets/images/hero-main.webp"
                                alt="FranknDesign 3D BIM coordination model"
                                fill
                                sizes="(max-width: 768px) 100vw, 55vw"
                                style={{ objectFit: "cover", objectPosition: "center top" }}
                            />
                        </div>

                        <div className="about-badge">
                            <span className="about-badge-num">98.4%</span>
                            <span className="about-badge-label">Coordination Accuracy</span>
                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
}
