import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getProductByHandle } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { ChevronLeft, Minus, Plus, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { RelatedProducts } from "@/components/RelatedProducts";
import { useLanguageStore, useTranslation } from "@/lib/translations";
import { useProductTranslation } from "@/hooks/useProductTranslation";
import { useFormatMoney } from "@/lib/money";
import { applyDocumentMeta } from "@/lib/documentMeta";
import { ogLocale, seoDescriptions } from "@/lib/seoCopy";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { categoryPath, resolveProductCategorySlug } from "@/lib/catalog";
import { useUi } from "@/lib/uiCopy";
import { PRODUCT_PLACEHOLDER_SRC } from "@/lib/categoryAssets";

const ProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const addItem = useCartStore((state) => state.addItem);
  const { t } = useTranslation();
  const formatMoney = useFormatMoney();
  const ui = useUi();
  const language = useLanguageStore((state) => state.language);

  useEffect(() => {
    const loadProduct = async () => {
      if (!handle) return;
      try {
        const data = await getProductByHandle(handle);
        setProduct(data);
        if (data?.variants?.edges?.[0]) {
          setSelectedVariant(data.variants.edges[0].node);
        }
      } catch (error) {
        console.error("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [handle]);

  const { translatedTitle, translatedDescription } = useProductTranslation(
    product?.title || "",
    product?.description || ""
  );

  useEffect(() => {
    const seo = seoDescriptions(language);
    const locale = ogLocale(language);
    const path = handle ? `/produto/${handle}` : "/produtos";

    if (!product) {
      applyDocumentMeta({
        title: ui.metaProduct,
        description: seo.product,
        path,
        type: "product",
        locale,
        robots: loading ? "index, follow" : "noindex, follow",
      });
      return;
    }

    const images = (product.images?.edges || []).map((image: { node: { url: string } }) => image.node.url);
    const plainDescription = (product.description || seo.product).replace(/\s+/g, " ").trim();
    const description =
      plainDescription.length > 160 ? `${plainDescription.slice(0, 157).trim()}...` : plainDescription;

    applyDocumentMeta({
      title: `${product.title} | Destino Shop`,
      description,
      path,
      image: images[0],
      type: "product",
      locale,
    });

    if (!selectedVariant) return;
    const scriptId = "product-jsonld";
    const existing = document.getElementById(scriptId);
    existing?.remove();
    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.description || undefined,
      image: images.length ? images : undefined,
      category: product.productType || undefined,
      offers: {
        "@type": "Offer",
        priceCurrency: selectedVariant.price?.currencyCode || "CHF",
        price: selectedVariant.price?.amount,
        availability: selectedVariant.availableForSale
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        url: window.location.href,
      },
    });
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [handle, language, loading, product, selectedVariant, ui.metaProduct]);

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    if (!selectedVariant.availableForSale) {
      toast.error(t("productDetail.unavailable"), {
        description: t("productDetail.unavailableDesc"),
      });
      return;
    }

    const cartItem = {
      product: { node: product },
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity,
      selectedOptions: selectedVariant.selectedOptions || [],
    };

    addItem(cartItem);
    toast.success(t("productDetail.addedToCart"), {
      description: `${quantity}x ${translatedTitle}`,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="conteudo" className="flex-1 py-12">
          <div className="container-shop">
            <Skeleton className="h-8 w-32 mb-8" />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start md:gap-10 lg:gap-12">
              <Skeleton className="h-[600px] w-full" />
              <div className="space-y-6">
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-8 w-1/4" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="conteudo" className="flex-1 py-12">
          <div className="container-shop text-center">
            <h1 className="heading-page mb-4">{t("productDetail.notFound")}</h1>
            <Button asChild>
              <Link to="/produtos">{t("productDetail.backToProducts")}</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const images = product.images?.edges || [];
  const variants = product.variants?.edges || [];
  const price = selectedVariant?.price?.amount || product.priceRange?.minVariantPrice?.amount;
  const currency = selectedVariant?.price?.currencyCode || product.priceRange?.minVariantPrice?.currencyCode || "CHF";

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main id="conteudo" className="flex-1 py-6 md:py-8 lg:py-10">
        <div className="container-shop">
          <Breadcrumb className="mb-4 overflow-x-auto whitespace-nowrap pb-1 md:mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">{t("nav.home")}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/produtos">{ui.allProducts}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              {product.productType && (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link to={categoryPath(resolveProductCategorySlug(product.productType))}>
                        {ui.categoryNames[resolveProductCategorySlug(product.productType)]}
                      </Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                </>
              )}
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{translatedTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start md:gap-10 lg:gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-secondary/20">
                {images[selectedImage]?.node ? (
                  <img
                    src={images[selectedImage].node.url}
                    alt={translatedTitle}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={PRODUCT_PLACEHOLDER_SRC}
                    alt=""
                    className="h-full w-full object-cover opacity-90"
                  />
                )}
              </div>
              
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {images.map((image: any, index: number) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? "border-primary"
                          : "border-transparent hover:border-border"
                      }`}
                    >
                      <img
                        src={image.node.url}
                        alt={`${translatedTitle} - ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-4 md:sticky md:top-24">
              <div className="space-y-2">
                <h1 className="heading-section text-balance text-foreground md:text-[1.375rem] lg:text-2xl">
                  {translatedTitle}
                </h1>
                <div className="flex flex-wrap items-center gap-2">
                  {Number(selectedVariant?.compareAtPrice?.amount) > Number(price) && (
                    <span className="text-sm text-muted-foreground line-through">
                      {formatMoney(selectedVariant.compareAtPrice.amount, selectedVariant.compareAtPrice.currencyCode)}
                    </span>
                  )}
                  <span className="text-price text-xl text-foreground md:text-2xl">
                    {formatMoney(price, selectedVariant?.price?.currencyCode || currency)}
                  </span>
                  {selectedVariant?.availableForSale ? (
                    <Badge variant="secondary" className="font-medium">
                      {t("productDetail.inStock")}
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="font-medium">
                      {t("productDetail.outOfStock")}
                    </Badge>
                  )}
                </div>
              </div>

              {translatedDescription && (
                <div className="space-y-1.5">
                  <h2 className="text-xs font-medium text-muted-foreground">{t("productDetail.description")}</h2>
                  <p className="text-lead text-foreground/80 text-balance">
                    {translatedDescription}
                  </p>
                </div>
              )}

              {product.options?.length > 0 && variants.length > 1 && (
                <div className="space-y-3">
                  {product.options.map((option: any) => (
                    <div key={option.name}>
                      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                        {option.name}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {option.values.map((value: string) => {
                          const variantForValue = variants.find((v: any) =>
                            v.node.selectedOptions.some(
                              (opt: any) => opt.name === option.name && opt.value === value
                            )
                          );
                          const isSelected = selectedVariant?.selectedOptions?.some(
                            (opt: any) => opt.name === option.name && opt.value === value
                          );

                          return (
                            <Button
                              key={value}
                              variant={isSelected ? "default" : "outline"}
                              size="sm"
                              className="h-8 px-3 text-xs font-medium shadow-none"
                              onClick={() => variantForValue && setSelectedVariant(variantForValue.node)}
                              disabled={!variantForValue?.node.availableForSale}
                            >
                              {value}
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2">
                <div className="flex h-10 shrink-0 items-center rounded-full border border-foreground/15">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10"
                    aria-label={t("productDetail.quantity")}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-6 text-center text-sm font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10"
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={quantity >= 10}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  className="h-10 min-w-0 flex-1 px-4 text-sm font-medium shadow-none"
                  onClick={handleAddToCart}
                  disabled={!selectedVariant?.availableForSale}
                >
                  <ShoppingCart />
                  {t("productDetail.addToCart")}
                </Button>
              </div>

              {product.productType && (
                <p className="text-xs text-muted-foreground">
                  {t("productDetail.category")}:{" "}
                  <Link
                    to={categoryPath(resolveProductCategorySlug(product.productType))}
                    className="font-medium text-foreground hover:text-primary"
                  >
                    {ui.categoryNames[resolveProductCategorySlug(product.productType)]}
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>

        <RelatedProducts 
          currentProductHandle={handle || ""} 
          productType={product.productType} 
        />
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
