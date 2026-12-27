import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Returns = () => {
  const { tp } = usePageTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-10 md:py-16">
          <div className="container-shop">
            <div className="max-w-4xl mx-auto">
              <h1 className="mb-8 text-3xl font-bold md:text-4xl">{tp("returns", "title")}</h1>
              <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("returns", "s1Title")}</h2>
                  <p>{tp("returns", "s1Text")}</p>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("returns", "s2Title")}</h2>
                  <p>{tp("returns", "s2Intro")}</p>
                  <ul className="list-disc pl-6 space-y-2">
                    {[1, 2, 3].map(i => <li key={i}>{tp("returns", `s2L${i}`)}</li>)}
                  </ul>
                  <p className="mt-4">{tp("returns", "s2NotAccepted")}</p>
                  <ul className="list-disc pl-6 space-y-2">
                    {[4, 5, 6, 7].map(i => <li key={i}>{tp("returns", `s2L${i}`)}</li>)}
                  </ul>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("returns", "s3Title")}</h2>
                  <ol className="list-decimal pl-6 space-y-3">
                    {[1, 2, 3, 4, 5].map(i => <li key={i}>{tp("returns", `s3L${i}`)}</li>)}
                  </ol>
                </section>
                {[4, 5, 6, 7].map(s => (
                  <section key={s}>
                    <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("returns", `s${s}Title`)}</h2>
                    <p>{tp("returns", `s${s}Text`)}</p>
                  </section>
                ))}
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">{tp("returns", "s8Title")}</h2>
                  <p>{tp("returns", "s8Text")}<br />E-mail: contato@destinoshop.ch<br />Telefone: +41 76 627 71 77</p>
                </section>
                <p className="text-sm italic mt-8">{tp("returns", "lastUpdate")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Returns;
