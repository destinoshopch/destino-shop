import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PolicyNav } from "@/components/PolicyNav";
import { useTranslation } from "@/lib/translations";

type LegalPageLayoutProps = {
  title: string;
  subtitle?: string;
  lastUpdate?: string;
  children: ReactNode;
};

export const LegalPageLayout = ({ title, subtitle, lastUpdate, children }: LegalPageLayoutProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="conteudo" className="flex-1">
        <section className="border-b bg-gradient-subtle section-pad-y">
          <div className="container-shop">
            <h1 className="heading-page text-center">{title}</h1>
            {subtitle ? (
              <p className="text-lead mx-auto mt-4 max-w-3xl text-center text-muted-foreground md:mt-5">{subtitle}</p>
            ) : null}
            <PolicyNav />
          </div>
        </section>

        <section className="page-pad-y">
          <div className="container-shop">
            <div className="mx-auto max-w-3xl space-y-4 md:space-y-5">{children}</div>
            {lastUpdate ? (
              <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted-foreground">{lastUpdate}</p>
            ) : null}
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-secondary/30 p-6 text-center md:mt-10">
              <Link to="/contato" className="font-medium text-primary hover:underline">
                {t("nav.contact")}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export const LegalSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="rounded-2xl border bg-card p-5 md:p-6">
    <h2 className="heading-section mb-3 text-foreground">{title}</h2>
    <div className="space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">{children}</div>
  </section>
);

export const LegalList = ({ items, ordered = false }: { items: string[]; ordered?: boolean }) => {
  const ListTag = ordered ? "ol" : "ul";

  return (
    <ListTag className={`space-y-2 ${ordered ? "list-decimal pl-5" : ""}`}>
      {items.map((item, index) => (
        <li key={`${index}-${item}`} className={ordered ? "pl-1" : "flex items-start gap-2.5"}>
          {ordered ? null : <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />}
          <span>{item}</span>
        </li>
      ))}
    </ListTag>
  );
};
