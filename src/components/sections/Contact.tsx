"use client";

import { useState, type FormEvent } from "react";
import { guestOptions } from "@/lib/site";
import { phones, whatsappLink } from "@/lib/whatsapp";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { track } from "@/components/analytics/LeadTracking";
import { SocialLinks } from "@/components/ui/SocialLinks";
import styles from "./Contact.module.css";

const functions = ["Roka", "Haldi", "Mehendi", "Sangeet", "Pheras", "Reception"];

export function Contact() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    if (!name) {
      setError("Please tell us your name.");
      return;
    }
    setError("");

    const partner = String(data.get("partner") ?? "").trim();
    const date = String(data.get("date") ?? "");
    const city = String(data.get("city") ?? "").trim();
    const guests = String(data.get("guests") ?? "");
    const picked = data.getAll("functions").map(String);
    const note = String(data.get("message") ?? "").trim();

    const lines = [
      "Namaste WeddingVale!",
      `I'm ${name}${partner ? `, planning a wedding with ${partner}` : ", planning a wedding"}.`,
      date && `Date: ${new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`,
      city && `City or destination: ${city}`,
      guests && `Guests: ${guests}`,
      picked.length > 0 && `Functions: ${picked.join(", ")}`,
      note && `\n${note}`,
    ].filter(Boolean);

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    track("generate_lead", { method: "whatsapp_form" });
    setSent(true);
  };

  return (
    <section id="contact" className={`section tone-dark ${styles.contact}`} data-formation="5" data-tone="dark" aria-labelledby="contact-title">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.main}>
          <p className="eyebrow">With love, from our team</p>
          <h2 id="contact-title" className="h-section">
            Let&apos;s plan your <em>dream wedding.</em>
          </h2>
          <p className="lede">
            Fill in what you know. It opens WhatsApp with your details ready to send, and a planner replies personally.
          </p>

          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="c-name">Your name</label>
              <input id="c-name" name="name" autoComplete="name" required aria-invalid={!!error} aria-describedby={error ? "c-name-error" : undefined} />
              {error && (
                <p id="c-name-error" className={styles.error}>
                  {error}
                </p>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="c-partner">Partner&apos;s name</label>
              <input id="c-partner" name="partner" />
            </div>
            <div className={styles.field}>
              <label htmlFor="c-date">Wedding date</label>
              <input id="c-date" name="date" type="date" />
            </div>
            <div className={styles.field}>
              <label htmlFor="c-city">City or destination</label>
              <input id="c-city" name="city" autoComplete="address-level2" />
            </div>
            <div className={`${styles.field} ${styles.wide}`}>
              <label htmlFor="c-guests">Guests</label>
              <select id="c-guests" name="guests" defaultValue="">
                <option value="" disabled>
                  Choose a range
                </option>
                {guestOptions.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </div>
            <fieldset className={`${styles.field} ${styles.wide} ${styles.chips}`}>
              <legend>Functions you are planning</legend>
              {functions.map((f) => (
                <label key={f}>
                  <input type="checkbox" name="functions" value={f} />
                  <span>{f}</span>
                </label>
              ))}
            </fieldset>
            <div className={`${styles.field} ${styles.wide}`}>
              <label htmlFor="c-message">Anything else</label>
              <textarea id="c-message" name="message" rows={3} />
            </div>
            <div className={`${styles.wide} ${styles.submit}`}>
              <button type="submit" className="btn btn--gold">
                <WhatsAppIcon /> Send on WhatsApp
              </button>
              {sent && <p role="status">WhatsApp opened in a new tab. Just press send.</p>}
            </div>
          </form>
        </div>

        <aside className={styles.aside}>
          <p className={`script ${styles.love}`}>Every love story starts with a hello.</p>
          <div>
            {phones.map((p) => (
              <a key={p.href} className={styles.phone} href={p.href}>
                <PhoneIcon /> {p.display}
              </a>
            ))}
          </div>
          <a className={`btn btn--ghost ${styles.quick}`} href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Just say hello
          </a>
          <SocialLinks />
        </aside>
      </div>
    </section>
  );
}
