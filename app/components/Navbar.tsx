
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function Navbar() {
  const { language, setLanguage, messages } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigationRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigation = [
    { name: messages.nav.home, href: "#home" },
    { name: messages.nav.about, href: "#about" },
    { name: messages.nav.services, href: "#services" },
    { name: messages.nav.portfolio, href: "#portfolio" },
    { name: messages.nav.team, href: "#team" },
    { name: messages.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(event.target) &&
        !menuButtonRef.current?.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <Link href="/" className="brand">
        <img
          src={`${process.env.NODE_ENV === "production" ? "/rivona-website" : ""}/images/logo.png`}
          alt="Rivona4 Media Logo"
          className="brand-logo"
        />

        <span className="brand-name">RIVONA MEDIA</span>
      </Link>

      <nav
        ref={navigationRef}
        id="mobile-navigation"
        className={`main-nav${isMenuOpen ? " is-open" : ""}`}
      >
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <div className="language-switch" aria-label="Language">
          <button
            type="button"
            className={language === "en" ? "selected" : ""}
            aria-pressed={language === "en"}
            onClick={() => setLanguage("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={language === "ar" ? "selected" : ""}
            aria-pressed={language === "ar"}
            onClick={() => setLanguage("ar")}
          >
            AR
          </button>
        </div>

        <a
          href="https://wa.me/201284099799"
          target="_blank"
          rel="noopener noreferrer"
          className="header-contact"
        >
          {messages.nav.getInTouch}
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="mobile-menu-toggle"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}