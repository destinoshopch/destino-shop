import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Package, Truck, Clock, MapPin } from "lucide-react";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Shipping = () => {
  const { tp } = usePageTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-10 md:py-16">
        <div className="container-shop">
          <div className="max-w-4xl mx-auto">
            <h1 className="mb-4 text-3xl font-bold md:text-4xl">{tp("shipping", "title")}</h1>
            <p className="text-muted-foreground mb-8 md:mb-12">{tp("shipping", "subtitle")}</p>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {[
                { icon: Truck, titleKey: "freeShippingTitle", textKey: "freeShippingText" },
                { icon: Clock, titleKey: "fastDeliveryTitle", textKey: "fastDeliveryText" },
                { icon: MapPin, titleKey: "allSwitzerlandTitle", textKey: "allSwitzerlandText" },
                { icon: Package, titleKey: "trackingTitle", textKey: "trackingText" },
              ].map(({ icon: Icon, titleKey, textKey }) => (
                <div key={titleKey} className="bg-card p-6 rounded-lg border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{tp("shipping", titleKey)}</h3>
                      <p className="text-muted-foreground">{tp("shipping", textKey)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">{tp("shipping", "deliveryTimesTitle")}</h2>
                <div className="bg-card p-6 rounded-lg border">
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
                <h2 className="text-2xl font-bold mb-4">{tp("shipping", "costsTitle")}</h2>
                <div className="bg-card p-6 rounded-lg border">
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
                <h2 className="text-2xl font-bold mb-4">{tp("shipping", "orderTrackingTitle")}</h2>
                <div className="bg-card p-6 rounded-lg border">
                  <p className="mb-4">{tp("shipping", "orderTrackingText1")}</p>
                  <p className="text-muted-foreground">{tp("shipping", "orderTrackingText2")}</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">{tp("shipping", "policyTitle")}</h2>
                <div className="bg-card p-6 rounded-lg border">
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

            <div className="mt-12 p-6 bg-secondary/30 rounded-lg text-center">
              <h3 className="font-semibold text-lg mb-2">{tp("shipping", "questionsTitle")}</h3>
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
