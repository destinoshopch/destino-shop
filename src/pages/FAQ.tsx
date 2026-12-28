import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PolicyNav } from "@/components/PolicyNav";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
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
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="conteudo" className="flex-1">
        <section className="border-b bg-gradient-subtle section-pad-y">
          <div className="container-shop">
            <h1 className="heading-page text-center">{tp("faq", "title")}</h1>
            <p className="text-lead mx-auto mt-4 max-w-3xl text-center text-muted-foreground md:mt-5">{tp("faq", "subtitle")}</p>
            <PolicyNav />
          </div>
        </section>

        <section className="page-pad-y">
          <div className="container-shop">
            <div className="mx-auto max-w-3xl">
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${index}`}
                    className="rounded-2xl border bg-card px-5 md:px-6"
                  >
                    <AccordionTrigger className="py-4 text-left text-base font-semibold hover:no-underline md:text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground md:text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              <div className="mt-10 rounded-2xl bg-secondary/30 p-6 text-center md:mt-12">
                <h2 className="mb-2 text-base font-semibold md:text-lg">{tp("faq", "stillQuestions")}</h2>
                <p className="mb-4 text-sm text-muted-foreground md:text-base">{tp("faq", "stillQuestionsText")}</p>
                <Link to="/contato" className="font-medium text-primary hover:underline">
                  {tp("faq", "goToContact")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
