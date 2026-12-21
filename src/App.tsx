import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import ChatWidget from "./components/portfolio/ChatWidget";
import NotFound from "./pages/NotFound";
import StreamlinedCheckout from "./pages/case-studies/StreamlinedCheckout";
import ShoppingModernization from "./pages/case-studies/ShoppingModernization";
import PhotoForecasting from "./pages/case-studies/PhotoForecasting";
import CatalogEnrichment from "./pages/case-studies/CatalogEnrichment";
import Haemonetics from "./pages/case-studies/Haemonetics";
import SpyderDatacolor from "./pages/case-studies/SpyderDatacolor";
import TegHemostasis from "./pages/case-studies/TegHemostasis";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="/portfolio-new" element={<Navigate to="/" replace />} />
          <Route path="/case-study/streamlined-checkout" element={<StreamlinedCheckout />} />
          <Route path="/case-study/shopping-modernization" element={<ShoppingModernization />} />
          <Route path="/case-study/photo-forecasting" element={<PhotoForecasting />} />
          <Route path="/case-study/catalog-enrichment" element={<CatalogEnrichment />} />
          <Route path="/case-study/haemonetics" element={<Haemonetics />} />
          <Route path="/case-study/spyder-datacolor" element={<SpyderDatacolor />} />
          <Route path="/case-study/teg-hemostasis" element={<TegHemostasis />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ChatWidget />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
