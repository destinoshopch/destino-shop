import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { usePageTranslation } from "@/lib/usePageTranslation";
import { usePaymentMethodsFaqAnswer } from "@/lib/storePaymentMethods";

const FAQ = () => {
  const { tp } = usePageTranslation();
  const paymentMethodsAnswer = usePaymentMethodsFaqAnswer();

  const faqs = Array.from({ length: 10 }, (_, i) => ({
    question: tp("faq", `q${i + 1}`),
    answer: i === 1 ? paymentMethodsAnswer : tp("faq", `a${i + 1}`),
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-10 md:py-16">
        <div className="container-shop">
          <div className="max-w-3xl mx-auto">
            <h1 className="mb-4 text-3xl font-bold md:text-4xl">{tp("faq", "title")}</h1>
            <p className="text-muted-foreground mb-8 md:mb-12">{tp("faq", "subtitle")}</p>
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
