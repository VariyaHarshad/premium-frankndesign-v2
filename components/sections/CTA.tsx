"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // ── Watermark: fade in + slow parallax ───────────
            gsap.from(".cta-watermark", {
                opacity: 0,
                duration: 1.4,
                ease: "power3.out",
                scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
            });
            gsap.to(".cta-watermark", {
                yPercent: -12,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });

            // ── Heading word reveal ──────────────────────────
            const split = new SplitType(".cta-heading", { types: "words" });
            if (split.words) {
                split.words.forEach((w) => {
                    const p = w.parentElement;
                    if (p) {
                        p.style.overflow = "hidden";
                        p.style.display = "inline-block";
                        p.style.verticalAlign = "top";
                    }
                });
                gsap.from(split.words, {
                    yPercent: 110,
                    stagger: 0.05,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".cta-heading", start: "top 85%" },
                });
            }

            // ── Sub + button ─────────────────────────────────
            gsap.from(".cta-sub, .cta-btn", {
                opacity: 0,
                y: 24,
                stagger: 0.15,
                duration: 0.85,
                ease: "power3.out",
                scrollTrigger: { trigger: ".cta-sub", start: "top 88%" },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="cta-root" id="contact">

            {/* ── Brand watermark ──────────────────────────── */}
            <div className="cta-watermark" aria-hidden="true">
                FRANKNDESIGN
            </div>

            {/* ── Content ──────────────────────────────────── */}
            <div className="cta-inner">
                <h2 className="cta-heading">
                    Ready to Build<br />
                    <span className="cta-accent">Something Legendary?</span>
                </h2>
                <p className="cta-sub">
                    Let's talk about how FrankNDesign can bring your next themed
                    entertainment or attractions project from concept to reality.
                </p>
                <a href="mailto:info@frankndesign.com" className="cta-btn">
                    Start the Conversation →
                </a>
            </div>

        </section>
    );
}
