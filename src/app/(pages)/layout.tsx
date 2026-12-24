import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import styles from "@/components/blog/Blog.module.css";

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header onHome={false} />
      <main id="main" className={styles.main}>
        <span id="top" />
        {children}
      </main>
      <div className={styles.footerWrap}>
        <Footer onHome={false} />
      </div>
      <WhatsAppFab />
    </>
  );
}
