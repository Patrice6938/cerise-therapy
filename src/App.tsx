import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CuisineTherapie from "./pages/CuisineTherapie";
import AteliersParticuliers from "./pages/AteliersParticuliers";
import AteliersEntreprises from "./pages/AteliersEntreprises";
import AteliersCollectivites from "./pages/AteliersCollectivites";
import APropos from "./pages/APropos";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import MentionsLegales from "./pages/MentionsLegales";
import Confidentialite from "./pages/Confidentialite";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/cuisine-therapie" element={<CuisineTherapie />} />
          <Route path="/ateliers-particuliers" element={<AteliersParticuliers />} />
          <Route path="/ateliers-entreprises" element={<AteliersEntreprises />} />
          <Route path="/ateliers-collectivites" element={<AteliersCollectivites />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
