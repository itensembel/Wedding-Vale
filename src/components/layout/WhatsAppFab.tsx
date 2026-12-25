"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";
import styles from "./WhatsAppFab.module.css";

const RING_TEXT = "Chat on WhatsApp · Plan your wedding · ";

export function WhatsAppFab() {
  const [bubble, setBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("wv-bubble") === "1") return;
    let hide = 0;
    let observer: IntersectionObserver | undefined;
    const open = () => {
      setBubble(true);
      hide = window.setTimeout(() => setBubble(false), 10000);
    };
    const show = window.setTimeout(() => {
      const greeting = document.querySelector("[data-greeting]");
      if (!greeting) return open();
      // On wide screens the message would cover the New Year greeting, so it waits until that has scrolled up.
      let opened = false;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) return setBubble(false);
          if (!opened) open();
          opened = true;
        },
        { rootMargin: "-45% 0px 0px 0px" },
      );
      observer.observe(greeting);
    }, 9000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
      observer?.disconnect();
    };
  }, []);

  const close = () => {
    setBubble(false);
    setDismissed(true);
    sessionStorage.setItem("wv-bubble", "1");
  };

  return (
    <div className={styles.fab}>
      <div className={styles.bubble} data-show={bubble && !dismissed} role="status">
        <p>
          <strong>Namaste!</strong> Share your wedding date and city, and we will reply with ideas today.
        </p>
        <button className={styles.close} onClick={close} aria-label="Dismiss message">
          ×
        </button>
      </div>

      <a
        className={styles.button}
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with WeddingVale on WhatsApp"
        onClick={close}
      >
        <svg className={styles.ring} viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id="wv-ring" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0" />
          </defs>
          <text>
            <textPath href="#wv-ring" textLength="292">
              {RING_TEXT}
            </textPath>
          </text>
        </svg>
        <span className={styles.core}>
          <WhatsAppIcon />
        </span>
        <span className={styles.pulse} />
      </a>
    </div>
  );
}
