import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const NAV_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Achievements", href: "#achievements" },
  { label: "Theatron", href: "#theatron" },
  { label: "PKM", href: "#pkm" },
  { label: "Mentor", href: "#mentor" },
  { label: "Clan", href: "#clan" },
  { label: "Contact", href: "#contact" },
];

interface Props {
  visible: boolean;
  onLogoClick: () => void;
}

export default function StickyHeader({ visible, onLogoClick }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 60);
  });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-[100]"
    >
      <div
        className="transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(8, 4, 4, 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(200, 155, 60, 0.18)"
            : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo / Brand */}
          <button
            onClick={onLogoClick}
            className="group flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            {/* ETC logo placeholder — gold theatrical mask shape */}
            <div
              className="flex h-9 w-9 items-center justify-center border border-[color:var(--color-gold)]/60 text-[color:var(--color-gold)] transition-all duration-300 group-hover:border-[color:var(--color-gold)] group-hover:shadow-[0_0_14px_rgba(200,155,60,0.3)]"
              style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", letterSpacing: "0.05em" }}
            >
              ETC
            </div>
            <div className="hidden sm:block">
              <p
                className="text-[0.65rem] leading-none tracking-[0.45em] text-[color:var(--color-gold)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                EXPRESSIONS
              </p>
              <p
                className="mt-0.5 text-[0.5rem] leading-none tracking-[0.4em] text-[color:var(--color-gold-soft)]/70"
                style={{ fontFamily: "var(--font-display)" }}
              >
                THEATRE CLUB
              </p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-[0.65rem] tracking-[0.35em] text-[color:var(--color-ivory)]/60 transition-all duration-300 hover:text-[color:var(--color-gold-soft)] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[color:var(--color-gold)] after:transition-all after:duration-300 hover:after:w-full"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="flex flex-col items-center justify-center gap-1.5 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="h-px w-6 bg-[color:var(--color-gold)]/70 transition-all duration-300"
              style={{ transform: mobileOpen ? "rotate(45deg) translate(3px, 3px)" : "none" }}
            />
            <span
              className="h-px w-4 bg-[color:var(--color-gold)]/70 transition-all duration-300"
              style={{ opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="h-px w-6 bg-[color:var(--color-gold)]/70 transition-all duration-300"
              style={{ transform: mobileOpen ? "rotate(-45deg) translate(3px, -3px)" : "none" }}
            />
          </button>
        </div>

        {/* Mobile Nav */}
        <motion.div
          initial={false}
          animate={mobileOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden border-t border-[color:var(--color-gold)]/10 bg-[#080202]/95 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col px-6 py-4 gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[0.7rem] tracking-[0.4em] text-[color:var(--color-ivory)]/60 transition-colors duration-200 hover:text-[color:var(--color-gold-soft)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Gold bottom accent line */}
        {scrolled && (
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[color:var(--color-gold)]/30 to-transparent gold-shimmer" />
        )}
      </div>
    </motion.header>
  );
}
