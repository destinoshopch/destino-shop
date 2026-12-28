import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Heart, Eye, Target, Sparkles } from "lucide-react";
import { usePageTranslation } from "@/lib/usePageTranslation";

const About = () => {
  const { tp } = usePageTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main id="conteudo" className="flex-1">
        <section className="border-b bg-gradient-subtle section-pad-y">
          <div className="container-shop">
            <h1 className="heading-page text-center">{tp("about", "title")}</h1>
            <p className="text-lead mx-auto mt-4 max-w-3xl text-center text-muted-foreground md:mt-5">{tp("about", "subtitle")}</p>
          </div>
        </section>

        <section className="section-pad-y">
          <div className="container-shop">
            <div className="mx-auto max-w-4xl space-y-5 text-lead text-muted-foreground">
              <p className="text-[1.0625rem] leading-relaxed md:text-lg">{tp("about", "story1")}</p>
              <p className="leading-relaxed">{tp("about", "story2")}</p>
              <p className="leading-relaxed">{tp("about", "story3")}</p>
            </div>
          </div>
        </section>

        <section className="bg-secondary/20 section-pad-y">
          <div className="container-shop">
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
              <div className="space-y-3 text-center md:space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 md:h-16 md:w-16">
                  <Target className="h-7 w-7 text-primary md:h-8 md:w-8" />
                </div>
                <h2 className="heading-section">{tp("about", "missionTitle")}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{tp("about", "missionText")}</p>
              </div>
              <div className="space-y-3 text-center md:space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 md:h-16 md:w-16">
                  <Eye className="h-7 w-7 text-primary md:h-8 md:w-8" />
                </div>
                <h2 className="heading-section">{tp("about", "visionTitle")}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{tp("about", "visionText")}</p>
              </div>
              <div className="space-y-3 text-center md:space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 md:h-16 md:w-16">
                  <Heart className="h-7 w-7 text-primary md:h-8 md:w-8" />
                </div>
                <h2 className="heading-section">{tp("about", "valuesTitle")}</h2>
                <ul className="text-muted-foreground space-y-2">
                  <li><span className="font-semibold text-foreground">{tp("about", "faith")}:</span> {tp("about", "faithDesc")}</li>
                  <li><span className="font-semibold text-foreground">{tp("about", "quality")}:</span> {tp("about", "qualityDesc")}</li>
                  <li><span className="font-semibold text-foreground">{tp("about", "respect")}:</span> {tp("about", "respectDesc")}</li>
                  <li><span className="font-semibold text-foreground">{tp("about", "authenticity")}:</span> {tp("about", "authenticityDesc")}</li>
                  <li><span className="font-semibold text-foreground">{tp("about", "elegance")}:</span> {tp("about", "eleganceDesc")}</li>
                  <li><span className="font-semibold text-foreground">{tp("about", "trust")}:</span> {tp("about", "trustDesc")}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad-y">
          <div className="container-shop">
            <h2 className="heading-page mb-8 text-center md:mb-10">{tp("about", "specialTitle")}</h2>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4">
                  <Sparkles className="mt-1 h-5 w-5 flex-shrink-0 text-primary md:h-6 md:w-6" />
                  <div>
                    <h3 className="mb-2 text-base font-semibold md:text-lg">{tp("about", `special${i}Title`)}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{tp("about", `special${i}Text`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad-y bg-gradient-primary text-primary-foreground">
          <div className="container-shop text-center">
            <h2 className="heading-page mb-4">{tp("about", "ctaTitle")}</h2>
            <p className="text-lead mb-8 opacity-90">{tp("about", "ctaText")}</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
