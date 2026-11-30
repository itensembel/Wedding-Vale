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
    const show = window.setTimeout(() => setBubble(true), 9000);
    const hide = window.setTimeout(() => setBubble(false), 19000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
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
