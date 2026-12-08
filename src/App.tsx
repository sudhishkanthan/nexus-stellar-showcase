import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import OfficeBoySolutionsPage from "./pages/OfficeBoySolutionsPage";
import GamesDivisionPage from "./pages/GamesDivisionPage";
import DigitalMarketingSEOPage from "./pages/DigitalMarketingSEOPage";
import AIAutomationPage from "./pages/AIAutomationPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/office-boy-solutions" element={<OfficeBoySolutionsPage />} />
          <Route path="/games-division" element={<GamesDivisionPage />} />
          <Route path="/digital-marketing-seo" element={<DigitalMarketingSEOPage />} />
          <Route path="/ai-automation" element={<AIAutomationPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
