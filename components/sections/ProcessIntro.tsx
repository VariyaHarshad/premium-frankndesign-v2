"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessIntro() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // ── Image scales up as user scrolls through the section ──
            gsap.to(".pi-diagram-wrap", {
                scale: 1.4,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            // ── Label ────────────────────────────────────────
            gsap.from(".pi-eye", {
                opacity: 0,
                y: 16,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: { trigger: ".pi-content", start: "top 85%" },
            });

            // ── Heading word reveal ──────────────────────────
            const split = new SplitType(".pi-h2", { types: "words" });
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
                    stagger: 0.05,
                    duration: 0.85,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".pi-h2", start: "top 85%" },
                });
            }

            // ── Body ─────────────────────────────────────────
            gsap.from(".pi-body", {
                opacity: 0,
                y: 20,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: ".pi-body", start: "top 88%" },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="pi-root" id="process">
            <div className="pi-inner">

                {/* ── Image at natural size, scales on scroll ─ */}
                <div className="pi-diagram-wrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/assets/research-and-strategy.webp"
                        alt="Research and Strategy — inputs flow into FrankNDesign and become a finished build"
                        className="pi-diagram"
                        loading="eager"
                    />
                </div>

                {/* ── Dark scrim over image ───────────────── */}
                <div className="pi-scrim" />

                {/* ── Centered text ───────────────────────── */}
                <div className="pi-content">
                    <div className="pi-eye">How We Work</div>
                    <h2 className="pi-h2">
                        From Inputs<br />to Outcome
                    </h2>
                    <p className="pi-body">
                        Every project starts with what you bring — ideas, drawings, assets,
                        photos. FrankNDesign absorbs it all and delivers a fully coordinated,
                        construction-ready result.
                    </p>
                </div>

            </div>
        </section>
    );
}
