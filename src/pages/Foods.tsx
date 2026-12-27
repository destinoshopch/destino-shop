import { useRef } from "react";
import foods1 from "@/assets/foods-1.jpg";
import foods2 from "@/assets/foods-2.jpg";
import foods3 from "@/assets/foods-3.jpg";
import foods4 from "@/assets/foods-4.jpg";
import foods5 from "@/assets/foods-5.jpg";
import foods6 from "@/assets/foods-6.jpg";
import foods7 from "@/assets/foods-7.jpg";
import foods8 from "@/assets/foods-8.jpg";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Utensils, Sparkles, Truck, Users, Clock, ShieldCheck, Star, Heart, Instagram, Globe } from "lucide-react";
import { useTranslation } from "@/lib/translations";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageFlag } from "@/components/LanguageFlag";

const sectionTitle = "text-2xl font-bold tracking-tight text-foreground md:text-3xl";

const Foods = () => {
  const { t } = useTranslation();
  const whatsappNumber = "41766277177";
  const mapAddress = encodeURIComponent("Hohlstrasse 669, Zürich, Switzerland");

  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      video.play();
    }
  };

  const handleVideoLoaded = () => {
    const video = videoRef.current;
    if (video) {
      video.volume = 1;
      try {
        video.muted = false;
        video.play().catch(() => {
          video.muted = true;
          video.play();
        });
      } catch {
        video.muted = true;
      }
    }
  };

  const openWhatsApp = (message: string) => {
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const benefits = [
    { icon: Sparkles, titleKey: "foods.benefit1Title", descKey: "foods.benefit1Desc" },
    { icon: ShieldCheck, titleKey: "foods.benefit2Title", descKey: "foods.benefit2Desc" },
    { icon: Clock, titleKey: "foods.benefit3Title", descKey: "foods.benefit3Desc" },
    { icon: Users, titleKey: "foods.benefit4Title", descKey: "foods.benefit4Desc" },
    { icon: Truck, titleKey: "foods.benefit5Title", descKey: "foods.benefit5Desc" },
    { icon: MapPin, titleKey: "foods.benefit6Title", descKey: "foods.benefit6Desc" },
  ];

  const salgadosImages = [
    { src: foods1, name: "Coxinha" },
    { src: foods2, name: "Salgados" },
    { src: foods3, name: "Feijoada" },
    { src: foods4, name: "Feijoada Completa" },
    { src: foods5, name: "Arroz Carreteiro" },
    { src: foods6, name: "Coxinha Crua" },
    { src: foods7, name: "Coxinha Frita" },
    { src: foods8, name: "Quibe" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background hyphens-none text-balance">
      <Header />

      <main id="conteudo" className="flex-1">
      <section className="bg-gradient-to-b from-secondary/50 via-background to-background py-8 md:py-12">
        <div className="container-shop">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center md:gap-6">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-primary/15 bg-background px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              <LanguageFlag code="pt" />
              <span>{t("foods.heroTagline")}</span>
            </div>

            <div className="aspect-video w-full max-w-3xl overflow-hidden rounded-2xl border bg-foreground/5 shadow-sm">
              <video
                ref={videoRef}
                className="h-full w-full cursor-pointer object-cover"
                controls
                playsInline
                autoPlay
                muted
                loop
                poster=""
                onClick={handleVideoClick}
                onLoadedData={handleVideoLoaded}
              >
                <source src="/videos/vsl-destino-foods.mov" type="video/quicktime" />
                <source src="/videos/vsl-destino-foods.mov" type="video/mp4" />
              </video>
            </div>

            <div className="flex w-full flex-col items-center gap-4">
              <h1 className="max-w-full text-balance text-[clamp(1.15rem,4.6vw,3rem)] font-bold leading-tight tracking-tight text-foreground">
                {t("foods.heroTitle")}{" "}
                <span className="text-primary">{t("foods.heroSubtitle")}</span>
              </h1>

              <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
                {t("foods.heroDescription")}
              </p>

              <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <Button size="lg" onClick={() => openWhatsApp(t("foods.whatsappOrder"))}>
                  <Phone />
                  {t("foods.orderNow")}
                </Button>
                <Button size="lg" variant="outline" onClick={() => openWhatsApp(t("foods.whatsappMenu"))}>
                  <Utensils />
                  {t("foods.seeMenu")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-14">
        <div className="container-shop">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
            <h2 className={sectionTitle}>{t("foods.snacksTitle")}</h2>
            <p className="max-w-2xl text-muted-foreground">{t("foods.snacksText")}</p>
            <p className="text-base font-semibold text-primary md:text-lg">{t("foods.snacksHighlight")}</p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-10 md:py-14">
        <div className="container-shop">
          <div className="mb-6 text-center md:mb-8">
            <div className="mb-3 inline-flex items-center gap-2 text-primary">
              <Star className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">{t("foods.premiumQuality")}</span>
              <Star className="h-4 w-4" />
            </div>
            <h2 className={sectionTitle}>{t("foods.whyChooseTitle")}</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:gap-4">
            {benefits.map((item) => (
              <div key={item.titleKey} className="rounded-2xl border bg-background p-5 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{t(item.titleKey)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(item.descKey)}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button size="lg" variant="outline" onClick={() => openWhatsApp(t("foods.whatsappInfo"))}>
              {t("foods.contactUs")}
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-14">
        <div className="container-shop">
          <div className="mx-auto max-w-xl text-center">
            <h2 className={sectionTitle}>{t("foods.addressTitle")}</h2>
            <div className="mt-6 rounded-[2rem] border bg-background p-6 shadow-sm md:p-8">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <p className="text-xl font-bold text-foreground">Hohlstrasse 669, Zürich</p>
              <p className="mt-1 text-sm text-muted-foreground">{t("foods.viewOnMap")}</p>
              <Button
                size="lg"
                className="mt-6"
                onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${mapAddress}`, "_blank", "noopener,noreferrer")}
              >
                <MapPin />
                {t("foods.openMap")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-10 md:py-14">
        <div className="container-shop">
          <div className="mx-auto mb-6 max-w-3xl text-center md:mb-8">
            <h2 className={sectionTitle}>{t("foods.salgadosTitle")}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{t("foods.salgadosText")}</p>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
            {salgadosImages.map((item) => (
              <div key={item.name + item.src} className="aspect-square overflow-hidden rounded-2xl">
                <img src={item.src} alt={item.name} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" onClick={() => openWhatsApp(t("foods.whatsappSalgados"))}>
              <Utensils />
              {t("foods.orderSalgados")}
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t bg-white py-10 md:py-14">
        <div className="container-shop">
          <div className="mx-auto max-w-2xl rounded-[2rem] border bg-background p-6 text-center shadow-sm sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              <Heart className="h-4 w-4" />
              <span>Destino Foods</span>
            </div>

            <h2 className={`${sectionTitle} mt-4`}>{t("foods.contactTitle")}</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">{t("foods.contactText")}</p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" onClick={() => openWhatsApp(t("foods.whatsappOrder"))}>
                <Phone />
                {t("foods.whatsappNow")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${mapAddress}`, "_blank", "noopener,noreferrer")}
              >
                <MapPin />
                {t("foods.addressTitle")}
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <a
                href="https://instagram.com/destinoshop.ch"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-secondary/60 px-3 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                <Instagram className="h-4 w-4 text-primary" />
                @destinoshop.ch
              </a>
              <a
                href="tel:+41766277177"
                className="flex items-center justify-center gap-2 rounded-2xl bg-secondary/60 px-3 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                <Phone className="h-4 w-4 text-primary" />
                +41 76 627 71 77
              </a>
              <a
                href="https://destinoshop.ch"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-secondary/60 px-3 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                <Globe className="h-4 w-4 text-primary" />
                destinoshop.ch
              </a>
            </div>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
};

export default Foods;
