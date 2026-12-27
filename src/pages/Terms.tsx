import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Terms = () => {
  const { tp } = usePageTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-10 md:py-16">
          <div className="container-shop">
            <div className="max-w-4xl mx-auto">
              <h1 className="mb-8 text-3xl font-bold md:text-4xl">{tp("terms", "title")}</h1>
              <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("terms", "s1Title")}</h2>
                  <p>{tp("terms", "s1Text")}</p>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("terms", "s2Title")}</h2>
                  <p>{tp("terms", "s2Intro")}</p>
                  <ul className="list-disc pl-6 space-y-2">
                    {[1, 2, 3, 4].map(i => <li key={i}>{tp("terms", `s2L${i}`)}</li>)}
                  </ul>
                </section>
                {[3, 4, 5, 6, 7, 8, 9, 10, 11].map(s => (
                  <section key={s}>
                    <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("terms", `s${s}Title`)}</h2>
                    <p>{tp("terms", `s${s}Text`)}</p>
                    {s === 11 && (
                      <p>E-mail: contato@destinoshop.ch<br />Telefone: +41 76 627 71 77</p>
                    )}
                  </section>
                ))}
                <p className="text-sm italic mt-8">{tp("terms", "lastUpdate")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
