"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
    {
        src: "/assets/proj-gallery/da0a3df1-283c-41cb-9a6c-868ee9d4f62c_rw_1200.webp",
        category: "Themed Entertainment",
        title: "Hagrid's — Detail",
        span: 1,
    },
    {
        src: "/assets/proj-gallery/d77022de-e923-4370-ae7c-8ee2ecbdd5c7_rw_1200.webp",
        category: "Themed Entertainment",
        title: "Super Nintendo World",
        span: 1,
    },
    {
        src: "/assets/proj-gallery/a0fbee7a-195f-424e-bc70-3b0e357fa785_rw_1200.webp",
        category: "Themed Entertainment",
        title: "Mario Kart™: Bowser's Challenge",
        span: 1,
    },
    {
        src: "/assets/proj-gallery/5259e37b-098c-412a-a060-af45dfb2f32a_rw_1200.webp",
        category: "BIM Coordination",
        title: "Jurassic World — The Ride",
        span: 2,
    },
    {
        src: "/assets/proj-gallery/4884f555-28f4-480f-b626-dc51b8cf6b49_rw_1200.webp",
        category: "Visualization",
        title: "The Wizarding World",
        span: 1,
    },
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // ── Label ────────────────────────────────────────
            gsap.from(".proj-label", {
                opacity: 0,
                x: -18,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: { trigger: ".proj-label", start: "top 84%" },
            });

            // ── Heading word reveal ──────────────────────────
            const split = new SplitType(".proj-heading", { types: "words" });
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
                    scrollTrigger: { trigger: ".proj-heading", start: "top 84%" },
                });
            }

            // ── Grid items: curtain reveal per image ─────────
            const items =
                sectionRef.current?.querySelectorAll<HTMLElement>(".proj-item");
            items?.forEach((item, i) => {
                const curtain =
                    item.querySelector<HTMLElement>(".proj-curtain");
                const img = item.querySelector<HTMLElement>(".proj-img-inner");
                if (!curtain || !img) return;

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: item,
                        start: "top 84%",
                    },
                    delay: (i % 3) * 0.1,
                });

                tl.fromTo(
                    curtain,
                    { scaleX: 1, transformOrigin: "right center" },
                    { scaleX: 0, duration: 1, ease: "power4.inOut" }
                ).fromTo(
                    img,
                    { scale: 1.1 },
                    { scale: 1, duration: 1.3, ease: "power3.out" },
                    0
                );
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="proj-root" id="portfolio">
            <div className="proj-container">

                {/* ── Header ──────────────────────────────── */}
                <div className="proj-header">
                    <div className="proj-label">
                        <span className="proj-label-dash" />
                        Featured Projects
                    </div>
                    <h2 className="proj-heading">
                        Work That Speaks <span className="proj-accent">for Itself</span>
                    </h2>
                </div>

                {/* ── Grid ────────────────────────────────── */}
                <div className="proj-grid">
                    {PROJECTS.map((proj, i) => (
                        <div
                            key={i}
                            className="proj-item"
                            style={proj.span === 2 ? { gridColumn: "span 2" } : undefined}
                        >
                            <div className="proj-curtain" />
                            <div className="proj-img-inner">
                                <Image
                                    src={proj.src}
                                    alt={proj.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    style={{ objectFit: "cover", objectPosition: "center" }}
                                    loading="lazy"
                                />
                            </div>
                            <div className="proj-caption">
                                <span className="proj-category">{proj.category}</span>
                                <p className="proj-title">{proj.title}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
