"use client";

import { useEffect, useState } from "react";
import { launchEvent } from "@/lib/site";
import { ArrowIcon } from "@/components/ui/icons";
import styles from "./LaunchStrip.module.css";

/** Thin strip above the header announcing the brand launch, with a link to the live event page. */
export function LaunchStrip() {
  // Rendered as "upcoming" on the server; switches to "live" in the browser once the time has come.
  const [live, setLive] = useState(false);

  useEffect(() => {
    const start = new Date(launchEvent.startsAt).getTime();
    const check = () => setLive(Date.now() >= start);
    check();
    const timer = window.setInterval(check, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!launchEvent.show) return null;

  return (
    <div className={styles.strip} data-live={live}>
      <p className={styles.text}>
        <span className={styles.dot} aria-hidden="true" />
        {live ? (
          <>
            <strong>Our grand launch is live now</strong>
            <span className={styles.long}> · Join us online</span>
          </>
        ) : (
          <>
            <span className={styles.long}>WeddingVale grand launch · </span>
            <strong>
              <span className={styles.long}>{launchEvent.dateLabel}</span>
              <span className={styles.short}>Launching {launchEvent.shortDateLabel}</span>
              {` · ${launchEvent.timeLabel}`}
            </strong>
            <span className={styles.long}> IST</span>
          </>
        )}
      </p>
      <a className={styles.cta} href={launchEvent.url} target="_blank" rel="noopener">
        <span className={styles.long}>{live ? "Watch the launch" : "See the launch event"}</span>
        <span className={styles.short}>{live ? "Watch live" : "See event"}</span>
        <ArrowIcon width={14} />
      </a>
    </div>
  );
}
