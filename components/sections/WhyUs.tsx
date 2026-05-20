"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINES = [
    "We create collaborative,",
    "comprehensive, multipurpose",
    "3D models and documentation",
    "that will bring your ideas to life.",
];

export default function WhyUs() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const lines = sectionRef.current?.querySelectorAll<HTMLElement>(".why-line");
            if (!lines?.length) return;

            lines.forEach((line) => {
                const mask = line.querySelector<HTMLElement>(".why-mask");
                if (!mask) return;
                gsap.fromTo(
                    mask,
                    { scaleX: 1, transformOrigin: "100% 50%" },
                    {
                        scaleX: 0,
                        duration: 0.75,
                        ease: "power3.inOut",
                        scrollTrigger: { trigger: line, start: "top 82%" },
                    }
                );
            });

            gsap.from(".why-label", {
                opacity: 0,
                x: -18,
                duration: 0.75,
                ease: "power3.out",
                scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="why-root">
            <div className="why-container">
                <div className="why-grid">

                    <div className="why-label">
                        <span className="why-label-dash" />
                        <span>Why FranknDesign</span>
                    </div>

                    <div
                        className="why-text"
                        aria-label="We create collaborative, comprehensive, multipurpose 3D models and documentation that will bring your ideas to life."
                    >
                        {LINES.map((line, i) => (
                            <div key={i} className={`why-line${i === LINES.length - 1 ? " why-line--accent" : ""}`} aria-hidden="true">
                                {line}
                                <div className="why-mask" />
                            </div>
                        ))}
                    </div>

                </div>
                {/* Video inside container */}
                <div className="why-preview">
                    <video
                        src="/assets/images/frankndesign-intro.mp4"
                        autoPlay
                        playsInline
                        loop
                        muted
                    />
                </div>

            </div>
        </section>
    );
}
