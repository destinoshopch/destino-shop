import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Privacy = () => {
  const { tp } = usePageTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-10 md:py-16">
          <div className="container-shop">
            <div className="max-w-4xl mx-auto">
              <h1 className="mb-8 text-3xl font-bold md:text-4xl">{tp("privacy", "title")}</h1>
              <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("privacy", "s1Title")}</h2>
                  <p>{tp("privacy", "s1Text")}</p>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("privacy", "s2Title")}</h2>
                  <p>{tp("privacy", "s2Intro")}</p>
                  <ul className="list-disc pl-6 space-y-2">
                    {[1, 2, 3, 4, 5].map(i => <li key={i}>{tp("privacy", `s2L${i}`)}</li>)}
                  </ul>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("privacy", "s3Title")}</h2>
                  <p>{tp("privacy", "s3Text")}</p>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("privacy", "s4Title")}</h2>
                  <p>{tp("privacy", "s4Text")}</p>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("privacy", "s5Title")}</h2>
                  <p>{tp("privacy", "s5Intro")}</p>
                  <ul className="list-disc pl-6 space-y-2">
                    {[1, 2, 3, 4, 5].map(i => <li key={i}>{tp("privacy", `s5L${i}`)}</li>)}
                  </ul>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("privacy", "s6Title")}</h2>
                  <p>{tp("privacy", "s6Text")}</p>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("privacy", "s7Title")}</h2>
                  <p>{tp("privacy", "s7Text")}</p>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("privacy", "s8Title")}</h2>
                  <p>{tp("privacy", "s8Text")}</p>
                </section>
                <p className="text-sm italic mt-8">{tp("privacy", "lastUpdate")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
