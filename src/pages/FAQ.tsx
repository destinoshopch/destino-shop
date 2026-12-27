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
      <main className="flex-1 page-pad-y">
        <div className="container-shop">
          <div className="mx-auto max-w-3xl">
            <h1 className="heading-page mb-3 md:mb-4">{tp("faq", "title")}</h1>
            <p className="text-lead mb-8 text-muted-foreground md:mb-10">{tp("faq", "subtitle")}</p>
            <div className="space-y-4 md:space-y-5">
              {faqs.map((faq, index) => (
                <div key={index} className="rounded-2xl border bg-card p-5 md:p-6">
                  <h2 className="mb-2 text-base font-semibold md:mb-3 md:text-lg">{faq.question}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{faq.answer}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl bg-secondary/30 p-6 text-center md:mt-12">
              <h3 className="mb-2 text-base font-semibold md:text-lg">{tp("faq", "stillQuestions")}</h3>
              <p className="mb-4 text-sm text-muted-foreground md:text-base">{tp("faq", "stillQuestionsText")}</p>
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
