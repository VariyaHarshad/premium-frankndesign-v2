"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroLogo() {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        if (!svgRef.current) return;
        const letters = Array.from(svgRef.current.querySelectorAll<SVGElement>(".ll"));
        if (!letters.length) return;

        gsap.set(letters, { opacity: 0, strokeDashoffset: 3000 });
        gsap.to(letters, {
            opacity: 1,
            strokeDashoffset: 0,
            stagger: 0.08,
            duration: 1.8,
            ease: "power3.out",
            delay: 1.4,
        });
    }, []);

    return (
        <svg
            ref={svgRef}
            viewBox="0 0 1180 310"
            xmlns="http://www.w3.org/2000/svg"
            className="hero-logo-svg"
            aria-hidden="true"
        >
            <g
                fill="currentColor"
                fillOpacity={0.042}
                stroke="currentColor"
                strokeOpacity={0.1}
                strokeWidth={1.5}
                fontFamily="'Impact', 'Franklin Gothic Heavy', 'Arial Black', Arial, sans-serif"
                fontWeight={900}
            >
                {/* FRANKN — large display letters */}
                <text fontSize={215} letterSpacing={-2} y={220}>
                    {"FRANKN".split("").map((ch, i) => (
                        <tspan key={i} className="ll" strokeDasharray="3000">
                            {ch}
                        </tspan>
                    ))}
                </text>

                {/* DESIGN — smaller label below */}
                <text
                    fontSize={54}
                    fontFamily="'Arial Narrow', 'Arial', sans-serif"
                    fontWeight={700}
                    letterSpacing={22}
                    x={24}
                    y={288}
                >
                    {"DESIGN".split("").map((ch, i) => (
                        <tspan key={i} className="ll" strokeDasharray="900">
                            {ch}
                        </tspan>
                    ))}
                </text>
            </g>
        </svg>
    );
}
