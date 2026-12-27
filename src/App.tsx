import { lazy, Suspense, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DocumentMeta, SkipLink } from "./components/DocumentMeta";
import { FloatingActions } from "./components/FloatingActions";
import { CartDrawer } from "./components/CartDrawer";
import { ScrollToTop } from "./components/ScrollToTop";
import { LegacyCatalogRedirect } from "./components/LegacyCatalogRedirect";

const Index = lazy(() => import("./pages/Index"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Returns = lazy(() => import("./pages/Returns"));
const Terms = lazy(() => import("./pages/Terms"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Shipping = lazy(() => import("./pages/Shipping"));
const Foods = lazy(() => import("./pages/Foods"));
const NotFound = lazy(() => import("./pages/NotFound"));
const LinkBio = lazy(() => import("./pages/LinkBio"));

const queryClient = new QueryClient();

const AppContent = () => {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <ScrollToTop />
      <LegacyCatalogRedirect />
      <DocumentMeta />
      <SkipLink />
      <FloatingActions onCartClick={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} showTrigger={false} />
      <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/produtos" element={<Products />} />
        <Route path="/categoria/:slug" element={<Products />} />
        <Route path="/produto/:handle" element={<ProductDetail />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="/privacidade" element={<Privacy />} />
        <Route path="/devolucao" element={<Returns />} />
        <Route path="/termos" element={<Terms />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/envio" element={<Shipping />} />
        <Route path="/foods" element={<Foods />} />
         <Route path="/links" element={<LinkBio />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner position="top-center" />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
