import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Apple,
  Bath,
  Candy,
  ChevronDown,
  Coffee,
  Cookie,
  Gem,
  GlassWater,
  Home,
  Info,
  Mail,
  Menu,
  Package,
  Palette,
  Search,
  ShoppingBag,
  Soup,
  Sparkles,
  UtensilsCrossed,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CartDrawer } from "@/components/CartDrawer";
import { HeaderLanguageSelector } from "@/components/HeaderLanguageSelector";
import logo from "@/assets/logo.png";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "@/lib/translations";
import { activeCategories, categoryPath, useCatalogProducts, type CategorySlug } from "@/lib/catalog";
import { useUi } from "@/lib/uiCopy";

const desktopNavBtnClass =
  "h-9 whitespace-nowrap px-2 text-[0.8125rem] xl:h-10 xl:px-3 xl:text-sm 2xl:px-3.5 2xl:text-[0.9375rem]";

const categoryIcons: Partial<Record<CategorySlug, LucideIcon>> = {
  mercearia: Apple,
  "graos-e-farinhas": Wheat,
  "temperos-molhos-e-conservas": Soup,
  "biscoitos-e-snacks": Cookie,
  "balas-e-doces": Candy,
  bebidas: GlassWater,
  "chimarrao-e-chas": Coffee,
  cabelos: Sparkles,
  "higiene-e-beleza": Bath,
  "casa-e-cozinha": Package,
  "arte-e-decoracao": Palette,
  outros: Gem,
};

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();
  const ui = useUi();
  const { data: products = [] } = useCatalogProducts();
  const categories = activeCategories(products);

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/produtos?q=${encodeURIComponent(term)}` : "/produtos");
    setMobileMenuOpen(false);
  };

  const closeAndGo = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container-shop flex h-16 min-h-16 min-w-0 items-center gap-2 sm:gap-3 lg:h-16 lg:gap-3 xl:h-[4.5rem] xl:gap-5 2xl:h-[4.75rem] 2xl:gap-6">
        <Link to="/" className="mr-auto flex shrink-0 items-center lg:mr-0" aria-label="Destino Shop">
          <img src={logo} alt="Destino Shop" className="h-[3.75rem] w-auto lg:h-14 xl:h-[3.75rem] 2xl:h-16" />
        </Link>

        <nav className="hidden items-center lg:flex lg:gap-0 xl:gap-0.5 2xl:gap-1" aria-label={ui.categories}>
          <Button variant="ghost" className={desktopNavBtnClass} asChild>
            <Link to="/">{t("nav.home")}</Link>
          </Button>
          <Button variant="ghost" className={desktopNavBtnClass} asChild>
            <Link to="/produtos">{ui.allProducts}</Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={`${desktopNavBtnClass} gap-1`}>
                {ui.categories}
                <ChevronDown className="h-4 w-4 opacity-70" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="max-h-[min(70vh,24rem)] overflow-y-auto">
              {categories.map((category) => {
                const Icon = categoryIcons[category.slug] ?? ShoppingBag;
                return (
                  <DropdownMenuItem key={category.slug} asChild>
                    <Link to={categoryPath(category.slug)} className="flex cursor-pointer items-center gap-2">
                      <Icon className="h-4 w-4 text-primary" />
                      <span className="flex-1">{ui.categoryNames[category.slug]}</span>
                      <span className="text-xs text-muted-foreground">{category.count}</span>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" className={desktopNavBtnClass} asChild>
            <Link to="/foods" className="gap-1.5 xl:gap-2">
              <UtensilsCrossed className="hidden h-4 w-4 xl:block" />
              {ui.foods}
            </Link>
          </Button>
        </nav>

        <div className="hidden min-w-0 flex-1 lg:flex">
          <form
            onSubmit={submitSearch}
            className="flex h-10 w-full min-w-0 items-center rounded-full border bg-secondary/50 pl-3.5 pr-2 xl:h-11 xl:pl-4 2xl:h-12"
            role="search"
          >
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">{ui.searchLabel}</span>
              <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={ui.searchPlaceholder}
                className="h-9 border-0 bg-transparent pl-7 text-sm shadow-none placeholder:text-muted-foreground focus-visible:ring-0 xl:h-10 xl:text-[0.9375rem] 2xl:h-11"
              />
            </label>
          </form>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1 lg:ml-0 lg:gap-1.5 xl:gap-2">
          <div className="lg:hidden">
            <HeaderLanguageSelector />
          </div>
          <div className="hidden lg:block">
            <HeaderLanguageSelector />
          </div>
          <CartDrawer />
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={ui.openMenu}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[min(100%,22rem)] flex-col gap-0 overflow-y-auto p-0"
              onOpenAutoFocus={(event) => {
                event.preventDefault();
                (event.currentTarget as HTMLElement).focus();
              }}
            >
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
                {categories.map((category) => {
                  const Icon = categoryIcons[category.slug] ?? ShoppingBag;
                  return (
                    <Button key={category.slug} variant="ghost" className="justify-start" asChild>
                      <Link to={categoryPath(category.slug)} onClick={closeAndGo} className="gap-2">
                        <Icon className="text-primary" />
                        {ui.categoryNames[category.slug]}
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