import Image from "next/image";
import { getContentPage, servicePages } from "@/content/pages";
import type { ContentPage } from "@/content/types";
import type { BlogSummary } from "@/lib/blog";
import type { Crumb } from "@/lib/seo";
import { packages } from "@/lib/site";
import { phones, whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { FaqList } from "./FaqList";
import { LinkCards } from "./LinkCards";
import styles from "./PageView.module.css";

export function Breadcrumbs({ crumbs }: { crumbs: readonly Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.crumbs}>
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.path}>
            {i < crumbs.length - 1 ? <a href={c.path}>{c.name}</a> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** One layout for every service, destination and information page. */
export function PageView({ page, crumbs, posts }: { page: ContentPage; crumbs: readonly Crumb[]; posts: BlogSummary[] }) {
  const related = page.related.flatMap((path) => {
    if (path === "contact") return [{ path, name: "Contact us", eyebrow: "Talk to a planner" }];
    return getContentPage(path) ?? [];
  });

  return (
    <article className="wrap">
      <Breadcrumbs crumbs={crumbs} />

      <header className={styles.hero}>
        <div>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className={styles.title}>
            {page.h1[0]} <em>{page.h1[1]}</em>
          </h1>
          <p className={styles.answer}>{page.answer}</p>
          <div className={styles.ctas}>
            <a className="btn" href={whatsappLink(page.message)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
            <a className="btn btn--ghost" href={phones[0].href}>
              <PhoneIcon /> {phones[0].display}
            </a>
          </div>
        </div>
        <figure className={styles.figure}>
          <Image src={page.image.src} alt={page.image.alt} fill priority sizes="(max-width: 900px) 92vw, 42vw" />
        </figure>
      </header>

      {page.path === "services" && (
        <section className={styles.block} aria-labelledby="list-title">
          <h2 id="list-title">Our wedding services</h2>
          <LinkCards items={[...servicePages, getContentPage("destination-weddings")!].map((p) => ({ ...p, text: p.description }))} />
        </section>
      )}

      {page.path === "packages" && (
        <section className={styles.block} aria-labelledby="compare-title">
          <h2 id="compare-title">Compare the packages</h2>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Package</th>
                  <th scope="col">Guests</th>
                  <th scope="col">Best for</th>
                  <th scope="col">Highlights</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.title}</th>
                    <td>{p.guests}</td>
                    <td>{p.text}</td>
                    <td>{p.points.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {page.includes.length > 0 && (
        <section className={styles.block} aria-labelledby="includes-title">
          <h2 id="includes-title">{page.includesTitle ?? "What is included"}</h2>
          <ul className={styles.includes}>
            {page.includes.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {page.sections.length > 0 && (
        <div className={styles.sections}>
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <div>
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      )}

      <section className={styles.block} aria-labelledby="faq-title">
        <h2 id="faq-title">{page.path === "faq" ? "All questions" : "Questions families ask"}</h2>
        <FaqList faqs={page.faqs} />
      </section>

      <aside className={styles.cta}>
        <p className="script">Tell us your date.</p>
        <p>Share your wedding date, city and guest count, and a planner will reply with ideas and a clear budget.</p>
        <a className="btn btn--gold" href={whatsappLink(page.message)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Plan on WhatsApp
        </a>
      </aside>

      <section className={styles.block} aria-labelledby="related-title">
        <h2 id="related-title">You may also need</h2>
        <LinkCards items={related.map((p) => ({ path: p.path, name: p.name, text: p.eyebrow }))} />
      </section>

      {posts.length > 0 && (
        <section className={styles.block} aria-labelledby="reading-title">
          <h2 id="reading-title">From our blog</h2>
          <ul className={styles.reading}>
            {posts.map((p) => (
              <li key={p.slug}>
                <a href={`/blog/${p.slug}`}>
                  {p.title} <ArrowIcon width={18} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
