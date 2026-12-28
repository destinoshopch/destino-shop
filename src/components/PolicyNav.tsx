import { useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "@/lib/translations";

const policyLinks = [
  { to: "/privacidade", labelKey: "footer.privacy" },
  { to: "/devolucao", labelKey: "footer.returns" },
  { to: "/termos", labelKey: "footer.terms" },
  { to: "/faq", labelKey: "footer.faq" },
  { to: "/envio", labelKey: "footer.shipping" },
] as const;

export const PolicyNav = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>("[aria-current='page']");
    if (!nav || !active) return;

    const left = active.offsetLeft - (nav.clientWidth - active.clientWidth) / 2;
    nav.scrollTo({ left: Math.max(0, left), behavior: "auto" });
  }, [pathname]);

  return (
    <nav
      ref={navRef}
      className="mt-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide md:mt-8 md:flex-wrap md:justify-center"
      aria-label={t("footer.policies")}
    >
      {policyLinks.map(({ to, labelKey }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `inline-flex shrink-0 items-center rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary"
            }`
          }
        >
          {t(labelKey)}
        </NavLink>
      ))}
    </nav>
  );
};
