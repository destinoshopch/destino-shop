import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/translations";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="conteudo" className="flex flex-1 items-center justify-center bg-secondary/20 px-4 py-16">
        <div className="text-center">
          <h1 className="heading-page mb-4 text-foreground">404</h1>
          <p className="text-lead mb-6 text-muted-foreground">{t("notFound.message")}</p>
          <Button asChild>
            <Link to="/">{t("notFound.backHome")}</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
