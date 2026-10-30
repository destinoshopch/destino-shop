import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { usePageTranslation } from "@/lib/usePageTranslation";

const FAQ = () => {
  const { tp } = usePageTranslation();

  const faqs = Array.from({ length: 10 }, (_, i) => ({
    question: tp("faq", `q${i + 1}`),
    answer: tp("faq", `a${i + 1}`),
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-16">
        <div className="container-shop">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">{tp("faq", "title")}</h1>
            <p className="text-muted-foreground mb-12">{tp("faq", "subtitle")}</p>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-card p-6 rounded-lg border">
                  <h2 className="font-semibold text-lg mb-3">{faq.question}</h2>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-secondary/30 rounded-lg text-center">
              <h3 className="font-semibold text-lg mb-2">{tp("faq", "stillQuestions")}</h3>
              <p className="text-muted-foreground mb-4">{tp("faq", "stillQuestionsText")}</p>
              <a href="/contato" className="text-primary hover:underline font-medium">{tp("faq", "goToContact")}</a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
