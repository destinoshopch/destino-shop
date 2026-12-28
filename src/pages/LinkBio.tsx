import { Link } from "react-router-dom";
import { ChevronRight, Home, Instagram, MapPin, UtensilsCrossed } from "lucide-react";
import logo from "@/assets/logo.png";
import heroBanner from "@/assets/hero-banner-desktop.jpg";
import { useTranslation } from "@/lib/translations";
import { useUi } from "@/lib/uiCopy";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
    />
  </svg>
);

const LinkBio = () => {
  const { t } = useTranslation();
  const ui = useUi();
  const links = [
    { title: t("nav.home"), href: "/", icon: Home, featured: true },
    { title: ui.foods, href: "/foods", icon: UtensilsCrossed },
    {
      title: ui.whatsapp,
      href: `https://wa.me/41766277177?text=${encodeURIComponent(ui.whatsappMessage)}`,
      icon: WhatsAppIcon,
      external: true,
    },
    { title: "Instagram", href: "https://instagram.com/destinoshop.ch", icon: Instagram, external: true },
    {
      title: t("foods.addressTitle"),
      href: "https://maps.google.com/?q=Hohlstrasse+699,+8048+Zürich",
      icon: MapPin,
      external: true,
    },
  ];

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-8">
      <img src={heroBanner} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-0 bg-white/70" />
      <div className="relative z-10 flex w-full max-w-sm flex-col items-center rounded-3xl border bg-background px-5 py-8">
        <img src={logo} alt="" className="h-36 w-auto" />
        <h1 className="sr-only">Destino Shop</h1>
        <p className="mt-4 max-w-[16rem] whitespace-pre-line text-balance text-center text-base font-medium leading-snug text-foreground">
          {t("home.heroBanner1Subtitle")}
        </p>

        <nav className="mt-6 flex w-full flex-col gap-2" aria-label="Destino Shop">
          {links.map((item) => {
            const Icon = item.icon;
            const className = item.featured
              ? "flex h-14 items-center gap-3 rounded-2xl bg-primary px-3 text-primary-foreground"
              : "flex h-14 items-center gap-3 rounded-2xl border bg-card px-3 text-foreground hover:border-primary";
            const content = (
              <>
                <span
                  className={
                    item.featured
                      ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15"
                      : "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"
                  }
                >
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1 text-left text-sm font-medium">{item.title}</span>
                <ChevronRight className="size-4 shrink-0 opacity-70" />
              </>
            );
            return item.external ? (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
              </a>
            ) : (
              <Link key={item.href} to={item.href} className={className}>
                {content}
              </Link>
            );
          })}
        </nav>

        <p className="mt-6 text-center text-xs text-muted-foreground">© 2026 Destino Shop</p>
      </div>
    </div>
  );
};

export default LinkBio;
