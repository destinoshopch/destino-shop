import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PolicyNav } from "@/components/PolicyNav";
import { Package, Truck, Clock, MapPin } from "lucide-react";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Shipping = () => {
  const { tp } = usePageTranslation();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="conteudo" className="flex-1">
        <section className="border-b bg-gradient-subtle section-pad-y">
          <div className="container-shop">
            <h1 className="heading-page text-center">{tp("shipping", "title")}</h1>
            <p className="text-lead mx-auto mt-4 max-w-3xl text-center text-muted-foreground md:mt-5">
              {tp("shipping", "subtitle")}
            </p>
            <PolicyNav />
          </div>
        </section>

        <section className="page-pad-y">
          <div className="container-shop">
            <div className="mx-auto max-w-4xl">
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
                        <h2 className="mb-2 text-base font-semibold md:text-lg">{tp("shipping", titleKey)}</h2>
                        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{tp("shipping", textKey)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-6 md:space-y-8">
                <section>
                  <h2 className="heading-section mb-3 md:mb-4">{tp("shipping", "deliveryTimesTitle")}</h2>
                  <div className="rounded-2xl border bg-card p-5 md:p-6">
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {tp("shipping", "deliveryTimesIntro")}
                    </p>
                    <ul className="space-y-2.5 text-sm text-muted-foreground md:text-base">
                      {[
                        ["zurichRegion", "zurichDays"],
                        ["otherCities", "otherCitiesDays"],
                        ["otherRegions", "otherRegionsDays"],
                        ["alpineRegions", "alpineDays"],
                      ].map(([labelKey, valueKey]) => (
                        <li key={labelKey} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          <span>
                            <strong className="font-semibold text-foreground">{tp("shipping", labelKey)}:</strong>{" "}
                            {tp("shipping", valueKey)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="heading-section mb-3 md:mb-4">{tp("shipping", "costsTitle")}</h2>
                  <div className="rounded-2xl border bg-card p-5 md:p-6">
                    <div className="space-y-4">
                      {[
                        ["costTier1", "costTier1Price"],
                        ["costTier2", "costTier2Price"],
                        ["costTier3", "costTier3Price"],
                      ].map(([labelKey, priceKey], index, list) => (
                        <div
                          key={labelKey}
                          className={`flex items-center justify-between gap-4 ${index < list.length - 1 ? "border-b pb-4" : ""}`}
                        >
                          <span className="text-sm md:text-base">{tp("shipping", labelKey)}</span>
                          <span className="text-price shrink-0">{tp("shipping", priceKey)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="heading-section mb-3 md:mb-4">{tp("shipping", "orderTrackingTitle")}</h2>
                  <div className="space-y-3 rounded-2xl border bg-card p-5 text-sm leading-relaxed text-muted-foreground md:p-6 md:text-base">
                    <p>{tp("shipping", "orderTrackingText1")}</p>
                    <p>{tp("shipping", "orderTrackingText2")}</p>
                  </div>
                </section>

                <section>
                  <h2 className="heading-section mb-3 md:mb-4">{tp("shipping", "policyTitle")}</h2>
                  <div className="rounded-2xl border bg-card p-5 md:p-6">
                    <ul className="space-y-3">
                      {["address", "receiving", "delays", "damaged"].map((key) => (
                        <li key={key} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          <span>
                            <strong className="font-semibold text-foreground">
                              {tp("shipping", `${key}Word`)}:
                            </strong>{" "}
                            {tp("shipping", `policy${key.charAt(0).toUpperCase() + key.slice(1)}`)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>

              <div className="mt-10 rounded-2xl bg-secondary/30 p-6 text-center md:mt-12">
                <h2 className="mb-2 text-base font-semibold md:text-lg">{tp("shipping", "questionsTitle")}</h2>
                <p className="mb-4 text-sm text-muted-foreground md:text-base">{tp("shipping", "questionsText")}</p>
                <Link to="/contato" className="font-medium text-primary hover:underline">
                  {tp("shipping", "contactUs")}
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

export default Shipping;
