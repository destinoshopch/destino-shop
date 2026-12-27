import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { useTranslation } from "@/lib/translations";
import { usePageTranslation } from "@/lib/usePageTranslation";
import { useUi } from "@/lib/uiCopy";
import { SHOPIFY_LEGAL_NOTICE_URL } from "@/lib/legalUrls";

const footerLinkClass = "text-muted-foreground hover:text-primary";

export const Footer = () => {
  const { t } = useTranslation();
  const { tp } = usePageTranslation();
  const ui = useUi();

  return (
    <footer className="border-t bg-white">
      <div className="container-shop py-8 sm:py-10 md:py-12 lg:py-14">
        <div className="mx-auto grid w-full min-w-0 max-w-6xl grid-cols-2 gap-x-5 gap-y-8 text-center sm:gap-x-8 sm:gap-y-10 md:grid-cols-4 md:gap-x-6 md:gap-y-8 md:text-left lg:gap-x-10 xl:gap-x-12">
          <div className="col-span-2 flex flex-col items-center gap-3 md:col-span-1 md:items-start md:gap-4">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Destino Shop" className="h-24 w-auto sm:h-28 md:h-28 lg:h-32" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground md:max-w-none">
              {tp("footerExtra", "description")}
            </p>
            <div className="flex justify-center gap-3 md:justify-start">
              <a
                href="https://instagram.com/destinoshop.ch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={footerLinkClass}
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a href="mailto:destinoshop@gmail.com" aria-label="destinoshop@gmail.com" className={footerLinkClass}>
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/41766277177"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="+41 76 627 71 77"
                className={footerLinkClass}
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="min-w-0 text-center md:text-left">
            <h3 className="mb-3 text-sm font-semibold tracking-tight md:mb-4 md:text-[0.9375rem]">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className={footerLinkClass}>
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link to="/sobre" className={footerLinkClass}>
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link to="/contato" className={footerLinkClass}>
                  {t("nav.contact")}
                </Link>
              </li>
              <li>
                <Link to="/produtos" className={footerLinkClass}>
                  {ui.allProducts}
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 text-center md:text-left">
            <h3 className="mb-3 text-sm font-semibold tracking-tight md:mb-4 md:text-[0.9375rem]">{t("footer.policies")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacidade" className={footerLinkClass}>
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link to="/devolucao" className={footerLinkClass}>
                  {t("footer.returns")}
                </Link>
              </li>
              <li>
                <Link to="/termos" className={footerLinkClass}>
                  {t("footer.terms")}
                </Link>
              </li>
              <li>
                <Link to="/faq" className={footerLinkClass}>
                  {t("footer.faq")}
                </Link>
              </li>
              <li>
                <Link to="/envio" className={footerLinkClass}>
                  {t("footer.shipping")}
                </Link>
              </li>
              <li>
                <a
                  href={SHOPIFY_LEGAL_NOTICE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  {t("footer.legalNotice")}
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 min-w-0 overflow-hidden md:col-span-1">
            <h3 className="mb-3 text-sm font-semibold tracking-tight md:mb-4 md:text-[0.9375rem]">{t("footer.contact")}</h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start justify-center gap-2 md:justify-start">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="text-left text-muted-foreground">{tp("footerExtra", "address")}</span>
              </li>
              <li className="flex items-start justify-center gap-2 md:justify-start">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <a
                  href="https://wa.me/41766277177"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  +41 76 627 71 77
                </a>
              </li>
              <li className="flex items-start justify-center gap-2 md:justify-start">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <a href="mailto:destinoshop@gmail.com" className={`min-w-0 break-all ${footerLinkClass}`}>
                  destinoshop@gmail.com
                </a>
              </li>
              <li className="flex items-start justify-center gap-2 md:justify-start">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <a
                  href="https://instagram.com/destinoshop.ch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  @destinoshop.ch
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 sm:mt-10 md:mt-12 md:pt-7">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 Destino Shop. {t("footer.allRights")}
          </p>
        </div>
      </div>
    </footer>
  );
};
