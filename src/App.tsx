import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/ScrollToTop";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// BLOG PAGES
import Blog1 from "./routes/blog.blog1";
import Blog2 from "./routes/blog.blog2";
import Blog3 from "./routes/blog.blog3";
import Blog4 from "./routes/blog.blog4";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* HOME PAGE */}
            <Route path="/" element={<Index />} />

            {/* BLOG ROUTES */}
            <Route path="/blog/blog1" element={<Blog1 />} />
            <Route path="/blog/blog2" element={<Blog2 />} />
            <Route path="/blog/blog3" element={<Blog3 />} />
            <Route path="/blog/blog4" element={<Blog4 />} />

            {/* 404 PAGE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
