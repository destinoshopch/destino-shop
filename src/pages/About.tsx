import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Heart, Eye, Target, Sparkles } from "lucide-react";
import { usePageTranslation } from "@/lib/usePageTranslation";

const About = () => {
  const { tp } = usePageTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="border-b bg-gradient-subtle section-pad-y">
          <div className="container-shop">
            <h1 className="text-balance text-center text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">{tp("about", "title")}</h1>
            <p className="mx-auto mt-4 max-w-3xl text-center text-base text-muted-foreground sm:text-lg md:mt-6 md:text-xl">{tp("about", "subtitle")}</p>
          </div>
        </section>

        <section className="section-pad-y">
          <div className="container-shop">
            <div className="max-w-4xl mx-auto space-y-6 text-lg text-muted-foreground">
              <p className="text-xl leading-relaxed">{tp("about", "story1")}</p>
              <p className="leading-relaxed">{tp("about", "story2")}</p>
              <p className="leading-relaxed">{tp("about", "story3")}</p>
            </div>
          </div>
        </section>

        <section className="bg-secondary/20 section-pad-y">
          <div className="container-shop">
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{tp("about", "missionTitle")}</h2>
                <p className="text-muted-foreground">{tp("about", "missionText")}</p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{tp("about", "visionTitle")}</h2>
                <p className="text-muted-foreground">{tp("about", "visionText")}</p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{tp("about", "valuesTitle")}</h2>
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

        <section className="py-16">
          <div className="container-shop">
            <h2 className="mb-8 text-center text-2xl font-bold sm:mb-12 sm:text-3xl md:text-4xl">{tp("about", "specialTitle")}</h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4">
                  <Sparkles className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{tp("about", `special${i}Title`)}</h3>
                    <p className="text-muted-foreground">{tp("about", `special${i}Text`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-primary text-primary-foreground">
          <div className="container-shop text-center">
            <h2 className="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl">{tp("about", "ctaTitle")}</h2>
            <p className="mb-8 text-base opacity-90 sm:text-lg md:text-xl">{tp("about", "ctaText")}</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
