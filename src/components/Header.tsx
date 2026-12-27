import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Apple,
  Bath,
  Candy,
  Gem,
  GlassWater,
  Home,
  Info,
  Mail,
  Menu,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  SprayCan,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CartDrawer } from "@/components/CartDrawer";
import { HeaderLanguageSelector } from "@/components/HeaderLanguageSelector";
import logo from "@/assets/logo.png";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useTranslation } from "@/lib/translations";
import { activeCatalogGroups, useCatalogProducts, type CatalogGroupId } from "@/lib/catalog";
import { useUi } from "@/lib/uiCopy";

const groupIcons: Record<CatalogGroupId, LucideIcon> = {
  lebensmittel: Apple,
  suessigkeiten: Candy,
  getraenke: GlassWater,
  koerperpflege: Sparkles,
  parfuemerie: SprayCan,
  koerperBad: Bath,
  schmuck: Gem,
  arte: Palette,
  casa: UtensilsCrossed,
};

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();
  const ui = useUi();
  const { data: products = [] } = useCatalogProducts();
  const groups = activeCatalogGroups(products);

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/produtos?q=${encodeURIComponent(term)}` : "/produtos");
    setMobileMenuOpen(false);
  };

  const closeAndGo = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container-shop flex h-16 items-center justify-center gap-2 md:gap-3">
        <Link to="/" className="mr-auto flex shrink-0 items-center md:mr-0" aria-label="Destino Shop">
          <img src={logo} alt="Destino Shop" className="h-10 w-auto md:h-12" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label={ui.categories}>
          <Button variant="ghost" className="px-3" asChild>
            <Link to="/">{t("nav.home")}</Link>
          </Button>
          <Button variant="ghost" className="px-3" asChild>
            <Link to="/produtos">{ui.allProducts}</Link>
          </Button>
          <Button variant="ghost" className="px-3" asChild>
            <Link to="/foods" className="gap-2">
              <UtensilsCrossed className="h-4 w-4" />
              {ui.foods}
            </Link>
          </Button>
        </nav>

        <div className="hidden h-11 w-64 min-w-0 items-center rounded-full border bg-secondary/50 pl-3 md:flex">
          <form onSubmit={submitSearch} className="min-w-0 flex-1" role="search">
            <label className="relative block">
              <span className="sr-only">{ui.searchLabel}</span>
              <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={ui.searchPlaceholder}
                className="h-10 border-0 bg-transparent pl-6 shadow-none focus-visible:ring-0"
              />
            </label>
          </form>
          <span className="h-5 w-px bg-border" aria-hidden="true" />
          <HeaderLanguageSelector />
        </div>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <div className="md:hidden">
            <HeaderLanguageSelector />
          </div>
          <CartDrawer />
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={ui.openMenu}>
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[min(100%,22rem)] flex-col gap-0 overflow-y-auto p-0">
              <SheetHeader className="sr-only">
                <SheetTitle>{ui.openMenu}</SheetTitle>
              </SheetHeader>
              <div className="flex items-center gap-3 border-b py-2 pl-3 pr-12">
                <Link to="/" onClick={closeAndGo} className="shrink-0">
                  <img src={logo} alt="Destino Shop" className="h-14 w-auto" />
                </Link>
                <form onSubmit={submitSearch} className="min-w-0 flex-1" role="search">
                  <label className="relative block">
                    <span className="sr-only">{ui.searchLabel}</span>
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={ui.searchPlaceholder}
                      className="h-9 rounded-full pl-9"
                    />
                  </label>
                </form>
              </div>
              <nav className="flex flex-col gap-1 px-3 py-3">
                <Button variant="ghost" className="justify-start" asChild>
                  <Link to="/" onClick={closeAndGo} className="gap-2">
                    <Home className="text-primary" />
                    {t("nav.home")}
                  </Link>
                </Button>
                <Button variant="ghost" className="justify-start" asChild>
                  <Link to="/produtos" onClick={closeAndGo} className="gap-2">
                    <ShoppingBag className="text-primary" />
                    {ui.allProducts}
                  </Link>
                </Button>
                <p className="px-4 pb-1 pt-3 text-xs font-medium text-muted-foreground">{ui.categories}</p>
                {groups.map((group) => {
                  const Icon = groupIcons[group.id];
                  return (
                    <Button key={group.id} variant="ghost" className="justify-start" asChild>
                      <Link to={`/produtos?group=${group.id}`} onClick={closeAndGo} className="gap-2">
                        <Icon className="text-primary" />
                        {ui.groups[group.id]}
                      </Link>
                    </Button>
                  );
                })}
                <p className="px-4 pb-1 pt-3 text-xs font-medium text-muted-foreground">{t("footer.quickLinks")}</p>
                <Button variant="ghost" className="justify-start" asChild>
                  <Link to="/foods" onClick={closeAndGo} className="gap-2">
                    <UtensilsCrossed className="text-primary" />
                    {ui.foods}
                  </Link>
                </Button>
                <Button variant="ghost" className="justify-start" asChild>
                  <Link to="/sobre" onClick={closeAndGo} className="gap-2">
                    <Info className="text-primary" />
                    {t("nav.about")}
                  </Link>
                </Button>
                <Button variant="ghost" className="justify-start" asChild>
                  <Link to="/contato" onClick={closeAndGo} className="gap-2">
                    <Mail className="text-primary" />
                    {t("nav.contact")}
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
