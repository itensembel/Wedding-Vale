"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, navHref, site } from "@/lib/site";
import { whatsappLink, phoneLink } from "@/lib/whatsapp";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { LaunchStrip } from "./LaunchStrip";
import styles from "./Header.module.css";

export function Header({ onHome = true }: { onHome?: boolean }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 400);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={styles.header}
        data-hidden={hidden && !open}
        data-scrolled={scrolled}
        data-open={open}
      >
        <LaunchStrip />
        <div className={`${styles.bar} wrap`}>
          <a
            href={onHome ? "#top" : "/"}
            className={styles.brand}
            aria-label={onHome ? `${site.name}, back to top` : `${site.name} home`}
          >
            <Image src="/brand/logo-gold.webp" alt="" width={46} height={48} priority />
            <span className={styles.wordmark}>
              Wedding<span>Vale</span>
            </span>
          </a>

          <nav className={styles.nav} aria-label="Main">
            {nav.map((item) => (
              <a key={item.href} href={navHref(item.href, onHome)} className="link-draw">
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <a className={styles.wa} href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <span className={styles.waIcon}>
                <WhatsAppIcon />
                <span className={styles.live} />
              </span>
              <span className={styles.roller}>
                <span>Chat on WhatsApp</span>
                <span>{site.phoneDisplay}</span>
              </span>
            </a>
            <button
              className={styles.toggle}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={styles.menu} data-open={open} aria-hidden={!open}>
        <nav className={styles.menuNav} aria-label="Mobile">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={navHref(item.href, onHome)}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${0.12 + i * 0.05}s` : "0s" }}
            >
              <small>0{i + 1}</small>
              {item.label}
            </a>
          ))}
        </nav>
        <div className={styles.menuFoot}>
          <a className="btn btn--gold" href={whatsappLink()} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <a className={styles.menuPhone} href={phoneLink} tabIndex={open ? 0 : -1}>
            <PhoneIcon width={18} /> {site.phoneDisplay} <ArrowIcon width={18} />
          </a>
        </div>
      </div>
    </>
  );
}
