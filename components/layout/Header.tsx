"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Process", href: "#process" },
    { label: "Resources", href: "#resources", hasDropdown: true },
    { label: "About", href: "#about", hasDropdown: true },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
            <div className="header-container">
                <Link href="/" className="header-logo" aria-label="FranknDesign Homepage">
                    <Image
                        src="/assets/logos/frankndesign-logo.webp"
                        alt="FranknDesign"
                        width={220}
                        height={70}
                        priority
                        className="brand-logo"
                    />
                </Link>

                <nav className="desktop-nav">
                    {navItems.map((item) => (
                        <Link href={item.href} key={item.label} className="nav-link">
                            <span>{item.label}</span>
                            {item.hasDropdown && <ChevronDown size={16} />}
                        </Link>
                    ))}
                </nav>

                <Link href="#contact" className="header-cta">
                    Start Project
                </Link>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setOpen(!open)}
                    aria-label="Menu"
                >
                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {open && (
                <div className="mobile-menu">
                    {navItems.map((item) => (
                        <Link
                            href={item.href}
                            key={item.label}
                            onClick={() => setOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}

                    <Link href="#contact" className="mobile-cta">
                        Start Project
                    </Link>
                </div>
            )}
        </header>
    );
}