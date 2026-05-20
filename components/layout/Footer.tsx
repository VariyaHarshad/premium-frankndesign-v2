import Link from "next/link";
import Image from "next/image";

const SERVICES = [
    { label: "Design", href: "#services" },
    { label: "Virtual Production", href: "#services" },
    { label: "BIM Management", href: "#services" },
    { label: "Visualization", href: "#services" },
    { label: "Strategic Planning", href: "#services" },
];

const STUDIO = [
    { label: "About Us", href: "#about" },
    { label: "Leadership", href: "#about" },
    { label: "Our Process", href: "#process" },
    { label: "Case Studies", href: "#portfolio" },
    { label: "Apply", href: "#contact" },
];

const CONNECT = [
    { label: "Contact Us", href: "mailto:info@frankndesign.com" },
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Twitter / X", href: "#" },
    { label: "Facebook", href: "#" },
];

const SOCIAL = [
    { short: "in", href: "#", label: "LinkedIn" },
    { short: "ig", href: "#", label: "Instagram" },
    { short: "x",  href: "#", label: "X / Twitter" },
    { short: "fb", href: "#", label: "Facebook" },
];

export default function Footer() {
    return (
        <footer className="footer-root">
            <div className="footer-container">

                {/* ── Main grid ──────────────────────────────── */}
                <div className="footer-grid">

                    {/* Brand col */}
                    <div className="footer-brand">
                        <Link href="/" aria-label="FranknDesign Homepage">
                            <Image
                                src="/assets/logos/frankndesign-logo.webp"
                                alt="FranknDesign"
                                width={160}
                                height={52}
                                className="footer-logo"
                            />
                        </Link>
                        <p className="footer-tagline">
                            Leaders in{" "}
                            <span className="footer-tag-accent">virtual production</span> and
                            documentation for projects that draw people together.
                        </p>
                    </div>

                    {/* Services col */}
                    <div className="footer-col">
                        <h4 className="footer-col-title">Services</h4>
                        <ul className="footer-links">
                            {SERVICES.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="footer-link">{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Studio col */}
                    <div className="footer-col">
                        <h4 className="footer-col-title">Studio</h4>
                        <ul className="footer-links">
                            {STUDIO.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="footer-link">{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect col */}
                    <div className="footer-col">
                        <h4 className="footer-col-title">Connect</h4>
                        <ul className="footer-links">
                            {CONNECT.map((l) => (
                                <li key={l.label}>
                                    <Link href={l.href} className="footer-link">{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* ── Bottom bar ─────────────────────────────── */}
                <div className="footer-bottom">
                    <span className="footer-copy">
                        © 2026 FranknDesign LLC · Clermont, Florida
                    </span>
                    <div className="footer-social">
                        {SOCIAL.map(({ short, href, label }) => (
                            <Link
                                key={label}
                                href={href}
                                aria-label={label}
                                className="footer-social-btn"
                            >
                                {short}
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
        </footer>
    );
}
