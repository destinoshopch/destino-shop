import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "@/lib/translations";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary/20">
      <div className="text-center">
        <h1 className="heading-page mb-4 text-foreground">404</h1>
        <p className="text-lead mb-4 text-muted-foreground">{t("notFound.message")}</p>
        <a href="/" className="text-primary underline hover:text-primary/80">
          {t("notFound.backHome")}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
