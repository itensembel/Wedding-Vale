import { abs, breadcrumbs, graph, organization, pageMeta, website, type Crumb } from "@/lib/seo";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/PageView";
import styles from "./contact.module.css";

const title = "Contact WeddingVale | Wedding Planners in Delhi NCR";
const description =
  "Call or WhatsApp WeddingVale on +91 98104 56558 to plan your wedding in Delhi NCR or a destination wedding in India. Share your date, city and guest count.";

export const metadata = pageMeta({ title, description, path: "/contact" });

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <div className="wrap">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className={styles.title}>
          Contact <em>WeddingVale</em>
        </h1>
        <p className={`lede ${styles.lede}`}>
          We plan weddings in Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad, and destination weddings across India.
          Call us, or send your details on WhatsApp.
        </p>
      </div>
      <div className={styles.panel}>
        <Contact />
      </div>
      <JsonLd
        data={graph(
          organization,
          website,
          { "@type": "ContactPage", "@id": `${abs("/contact")}#webpage`, url: abs("/contact"), name: title, description, inLanguage: "en-IN", about: { "@id": organization["@id"] } },
          breadcrumbs(crumbs),
        )}
      />
    </>
  );
}
