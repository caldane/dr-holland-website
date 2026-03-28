"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/team", label: "Our Team" },
  { href: "/patient-center", label: "Patient Center" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="container">
          <address style={{ fontStyle: "normal" }}>
            9421 North Robinson, Oklahoma City, OK 73114
          </address>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="tel:4058422275">📞 405-842-2275</a>
            <a href="mailto:hvrhokc@gmail.com">✉ hvrhokc@gmail.com</a>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container">
          <Link href="/" className="site-logo">
            <div className="site-logo-icon" aria-hidden="true">H</div>
            <div className="site-logo-text">
              Holland&apos;s Veterinary
              <small>Referral Hospital</small>
            </div>
          </Link>

          <button
            className="nav-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`main-nav${menuOpen ? " open" : ""}`} aria-label="Main navigation">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
