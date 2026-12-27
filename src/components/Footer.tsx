import { Link } from "react-router-dom";
import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { useTranslation } from "@/lib/translations";
import { usePageTranslation } from "@/lib/usePageTranslation";
import { activeCategories, categoryPath, useCatalogProducts } from "@/lib/catalog";
import { useUi } from "@/lib/uiCopy";

export const Footer = () => {
  const { t } = useTranslation();
  const { tp } = usePageTranslation();
  const ui = useUi();
  const { data: products = [] } = useCatalogProducts();
  const footerCategories = activeCategories(products);

  return (
    <footer className="border-t bg-white">
      <div className="container-shop py-10 md:py-14">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 text-center lg:grid lg:grid-cols-4 lg:items-start lg:gap-10 lg:text-left">
          <Link to="/" className="flex items-center lg:col-span-4 lg:justify-self-center">
            <img src={logo} alt="Destino Shop" className="h-24 w-auto lg:h-32" />
          </Link>
          <div className="flex flex-col items-center gap-4 lg:items-start">
            <p className="max-w-xs text-sm text-muted-foreground">
              {tp("footerExtra", "description")}
            </p>
            <div className="flex justify-center gap-3 lg:justify-start">
              <a href="https://instagram.com/destinoshop.ch" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="mailto:destinoshop@gmail.com" aria-label="destinoshop@gmail.com" className="text-muted-foreground hover:text-primary">
                <Mail className="h-5 w-5" />
              </a>
              <a href="https://wa.me/41766277177" target="_blank" rel="noopener noreferrer" aria-label="+41 76 627 71 77" className="text-muted-foreground hover:text-primary">
                <Phone className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="grid w-full max-w-md grid-cols-2 gap-6 lg:contents">
            <div>
              <h3 className="mb-3 font-semibold">{ui.categories}</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/produtos" className="text-muted-foreground hover:text-primary">
                    {ui.allProducts}
                  </Link>
                </li>
                {footerCategories.map((category) => (
                  <li key={category.slug}>
                    <Link to={categoryPath(category.slug)} className="text-muted-foreground hover:text-primary">
                      {ui.categoryNames[category.slug]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-semibold">{t("footer.quickLinks")}</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="text-muted-foreground hover:text-primary">{t("nav.home")}</Link></li>
                <li><Link to="/sobre" className="text-muted-foreground hover:text-primary">{t("nav.about")}</Link></li>
                <li><Link to="/contato" className="text-muted-foreground hover:text-primary">{t("nav.contact")}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-semibold">{t("footer.policies")}</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/privacidade" className="text-muted-foreground hover:text-primary">{t("footer.privacy")}</Link></li>
                <li><Link to="/devolucao" className="text-muted-foreground hover:text-primary">{t("footer.returns")}</Link></li>
                <li><Link to="/termos" className="text-muted-foreground hover:text-primary">{t("footer.terms")}</Link></li>
                <li><Link to="/faq" className="text-muted-foreground hover:text-primary">{t("footer.faq")}</Link></li>
                <li><Link to="/envio" className="text-muted-foreground hover:text-primary">{t("footer.shipping")}</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-start">
            <h3 className="mb-3 font-semibold">{t("footer.contact")}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start justify-center gap-2 lg:justify-start">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="text-muted-foreground">{tp("footerExtra", "address")}</span>
              </li>
              <li className="flex items-start justify-center gap-2 lg:justify-start">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <a href="https://wa.me/41766277177" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">+41 76 627 71 77</a>
              </li>
              <li className="flex items-start justify-center gap-2 lg:justify-start">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <a href="mailto:destinoshop@gmail.com" className="text-muted-foreground hover:text-primary">destinoshop@gmail.com</a>
              </li>
              <li className="flex items-start justify-center gap-2 lg:justify-start">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <a href="https://instagram.com/destinoshop.ch" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">@destinoshop.ch</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 Destino Shop. {t("footer.allRights")}
          </p>
        </div>
      </div>
    </footer>
  );
};
