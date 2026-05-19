"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import HeroLogo from "./HeroLogo";

gsap.registerPlugin(ScrollTrigger);

const FIND = {
    back:  "https://findrealestate.com/_next/static/media/back.f53e9773.jpg",
    house: "https://findrealestate.com/_next/static/media/house.8ed9b3db.png",
    cloud: "https://findrealestate.com/_next/static/media/cloud.c8800fa9.png",
    smoke: "https://findrealestate.com/_next/static/media/smoke.9f683cb4.png",
};

export default function Hero() {
    const heroRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set(heroRef.current, { visibility: "visible" });

            // ── Entry animation ──────────────────────────────
            const split = new SplitType(".hero-title h1", { types: "words" });

            // Each word gets overflow:hidden wrapper — FIND's exact word-reveal technique
            if (split.words) {
                split.words.forEach((word) => {
                    const parent = word.parentElement;
                    if (parent) {
                        parent.style.overflow = "hidden";
                        parent.style.display = "inline-block";
                        parent.style.verticalAlign = "top";
                    }
                });
            }

            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            tl.from(".hero-back", { opacity: 0, scale: 1.04, duration: 1.4 })
              .from(".hero-house-main", { opacity: 0, y: 50, duration: 1.2 }, "-=1.0")
              .from(".hero-cloud", { opacity: 0, stagger: 0.1, duration: 1.0 }, "-=0.9")
              .fromTo(
                split.words ?? [],
                { yPercent: 110 },
                { yPercent: 0, stagger: 0.04, duration: 0.75, ease: "power3.out" },
                "-=0.5"
              )
              .from(".hero-text, .hero-actions", {
                opacity: 0, y: 14, stagger: 0.1, duration: 0.7,
              }, "-=0.3");

            // ── Scroll parallax (ScrollTrigger scrub) ────────
            const st = {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
            };

            // Smoke: starts at translateY(70%) → rises to 0 as user scrolls
            gsap.fromTo(".hero-smoke-scroll",
                { yPercent: 70 },
                { yPercent: 0, ease: "none", scrollTrigger: st }
            );

            // House: rises upward — scene fills frame as user scrolls
            gsap.to(".hero-house-main", {
                yPercent: -18, scale: 1.12, ease: "none", scrollTrigger: st,
            });

            // Back image: subtle parallax
            gsap.to(".hero-back", {
                yPercent: -8, ease: "none", scrollTrigger: st,
            });

            // Content: fades out quickly as scroll begins (matches inspected opacity: 0.923)
            gsap.to(".hero-content", {
                yPercent: 3, scale: 0.97, opacity: 0, ease: "none",
                scrollTrigger: { ...st, end: "35% bottom" },
            });

            // Clouds: drift apart (matches inspected translateX(±0.23%))
            gsap.to(".cloud-a", { xPercent: -10, ease: "none", scrollTrigger: st });
            gsap.to(".cloud-b", { xPercent: 10, ease: "none", scrollTrigger: st });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        // hero_root: height 500vh, sticky scroll container
        <section ref={heroRef} className="hero-root" style={{ visibility: "hidden" }}>

            {/* hero_top: sticky, 100vh — stays in view for 400vh of scroll */}
            <div className="hero-top">
                <div className="hero-bg-layers">

                    {/* 1. hero_back — sky photo, full cover */}
                    <div className="hero-back">
                        <Image
                            src={FIND.back}
                            alt=""
                            fill
                            priority
                            style={{ objectFit: "cover", objectPosition: "center center" }}
                        />
                    </div>

                    {/* 2. hero_house — top: 60vh, 1708px tall at desktop */}
                    <div className="hero-house-main">
                        <Image
                            src={FIND.house}
                            alt="FranknDesign hero visual"
                            fill
                            priority
                            sizes="100vw"
                            style={{ objectFit: "cover", objectPosition: "top center" }}
                        />
                    </div>

                    {/* 3. hero_composite — duplicate, opacity 0, mask for reveal effect */}
                    <div className="hero-composite">
                        <div className="hero-house-inner">
                            <Image
                                src={FIND.house}
                                alt=""
                                fill
                                loading="eager"
                                sizes="100vw"
                                style={{ objectFit: "cover", objectPosition: "top center" }}
                            />
                        </div>
                    </div>

                    {/* 4. hero_clouds — same cloud image twice, mirrored positions */}
                    <div className="hero-clouds">
                        <div className="hero-cloud cloud-a">
                            <Image
                                src={FIND.cloud}
                                alt=""
                                width={2248}
                                height={954}
                                sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 33vw"
                            />
                        </div>
                        <div className="hero-cloud cloud-b">
                            <Image
                                src={FIND.cloud}
                                alt=""
                                width={2248}
                                height={954}
                                sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 33vw"
                            />
                        </div>
                    </div>

                    {/* 5. hero_logo — SVG brand watermark with stroke-draw animation */}
                    <HeroLogo />

                    {/* 6. hero_smoke — starts at translateY(70%), GSAP scrolls it up */}
                    <div className="hero-smoke hero-smoke-scroll">
                        <Image
                            src={FIND.smoke}
                            alt=""
                            fill
                            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 33vw"
                            style={{ objectFit: "cover", objectPosition: "top center" }}
                        />
                    </div>

                </div>

                {/* hero_content: full height grid, centered with padding-bottom offset */}
                <div className="hero-content">
                    <div className="hero-container">
                        <div className="hero-title">
                            <h1>
                                Virtual production for projects that draw people{" "}
                                <span className="hero-accent">together.</span>
                            </h1>
                        </div>
                        <div className="hero-text">
                            <p>
                                Award-winning virtual production.{" "}
                                <span className="em">Collaborative 3D models and design experiences worldwide.</span>
                            </p>
                        </div>
                        <div className="hero-actions">
                            <a href="#portfolio" className="hero-btn">
                                Explore Work
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="18" height="18">
                                    <path fill="currentColor" d="m20.78 12.531-6.75 6.75a.75.75 0 1 1-1.06-1.061l5.47-5.47H3.75a.75.75 0 1 1 0-1.5h14.69l-5.47-5.469a.75.75 0 1 1 1.06-1.061l6.75 6.75a.75.75 0 0 1 0 1.061" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* hero_overlap: positioned at bottom 100vh — handles fade-out into next section */}
            {/* <div>
                <div className="hero-overlap">
                    <div className="hero-overlap-smoke">
                        <Image
                            src={FIND.smoke}
                            alt=""
                            fill
                            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 33vw"
                            style={{ objectFit: "cover", objectPosition: "top center" }}
                        />
                    </div>
                    <div className="hero-overlap-overlay" />
                </div>
            </div> */}

        </section>
    );
}
