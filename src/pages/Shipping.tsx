import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Package, Truck, Clock, MapPin } from "lucide-react";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Shipping = () => {
  const { tp } = usePageTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 page-pad-y">
        <div className="container-shop">
          <div className="mx-auto max-w-4xl">
            <h1 className="heading-page mb-3 md:mb-4">{tp("shipping", "title")}</h1>
            <p className="text-lead mb-8 text-muted-foreground md:mb-10">{tp("shipping", "subtitle")}</p>

            <div className="mb-10 grid gap-4 md:mb-12 md:grid-cols-2 md:gap-6">
              {[
                { icon: Truck, titleKey: "freeShippingTitle", textKey: "freeShippingText" },
                { icon: Clock, titleKey: "fastDeliveryTitle", textKey: "fastDeliveryText" },
                { icon: MapPin, titleKey: "allSwitzerlandTitle", textKey: "allSwitzerlandText" },
                { icon: Package, titleKey: "trackingTitle", textKey: "trackingText" },
              ].map(({ icon: Icon, titleKey, textKey }) => (
                <div key={titleKey} className="rounded-2xl border bg-card p-5 md:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 md:h-12 md:w-12">
                      <Icon className="h-5 w-5 text-primary md:h-6 md:w-6" />
                    </div>
                    <div>
                      <h3 className="mb-2 text-base font-semibold md:text-lg">{tp("shipping", titleKey)}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{tp("shipping", textKey)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="heading-section mb-3 md:mb-4">{tp("shipping", "deliveryTimesTitle")}</h2>
                <div className="rounded-2xl border bg-card p-5 md:p-6">
                  <p className="mb-4">{tp("shipping", "deliveryTimesIntro")}</p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• <strong>{tp("shipping", "zurichRegion")}:</strong> {tp("shipping", "zurichDays")}</li>
                    <li>• <strong>{tp("shipping", "otherCities")}:</strong> {tp("shipping", "otherCitiesDays")}</li>
                    <li>• <strong>{tp("shipping", "otherRegions")}:</strong> {tp("shipping", "otherRegionsDays")}</li>
                    <li>• <strong>{tp("shipping", "alpineRegions")}:</strong> {tp("shipping", "alpineDays")}</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="heading-section mb-3 md:mb-4">{tp("shipping", "costsTitle")}</h2>
                <div className="rounded-2xl border bg-card p-5 md:p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b">
                      <span>{tp("shipping", "costTier1")}</span>
                      <span className="font-semibold">{tp("shipping", "costTier1Price")}</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b">
                      <span>{tp("shipping", "costTier2")}</span>
                      <span className="font-semibold">{tp("shipping", "costTier2Price")}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>{tp("shipping", "costTier3")}</span>
                      <span className="font-semibold">{tp("shipping", "costTier3Price")}</span>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="heading-section mb-3 md:mb-4">{tp("shipping", "orderTrackingTitle")}</h2>
                <div className="rounded-2xl border bg-card p-5 md:p-6">
                  <p className="mb-4">{tp("shipping", "orderTrackingText1")}</p>
                  <p className="text-muted-foreground">{tp("shipping", "orderTrackingText2")}</p>
                </div>
              </section>

              <section>
                <h2 className="heading-section mb-3 md:mb-4">{tp("shipping", "policyTitle")}</h2>
                <div className="rounded-2xl border bg-card p-5 md:p-6">
                  <ul className="space-y-3">
                    {["address", "receiving", "delays", "damaged"].map((key) => (
                      <li key={key} className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span><strong>{tp("shipping", `${key}Word`)}:</strong> {tp("shipping", `policy${key.charAt(0).toUpperCase() + key.slice(1)}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            <div className="mt-10 rounded-2xl bg-secondary/30 p-6 text-center md:mt-12">
              <h3 className="mb-2 text-base font-semibold md:text-lg">{tp("shipping", "questionsTitle")}</h3>
              <p className="text-muted-foreground mb-4">{tp("shipping", "questionsText")}</p>
              <a href="/contato" className="text-primary hover:underline font-medium">{tp("shipping", "contactUs")}</a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Shipping;
