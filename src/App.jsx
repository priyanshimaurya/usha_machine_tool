import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import QuoteDialog from './components/QuoteDialog';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollProgress from './components/ScrollProgress';
import PageLoader from './components/PageLoader';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SolutionsPage from './pages/SolutionsPage';
import CategoryPage from './pages/CategoryPage';
import MachineDetailPage from './pages/MachineDetailPage';
import ConveyorsPage from './pages/ConveyorsPage';
import ClientelePage from './pages/ClientelePage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import BlogAdminPage from './pages/BlogAdminPage';
import SeoLandingPage from './pages/SeoLandingPage';
import { SEO_LANDING_PAGES } from './data/seoPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [quoteState, setQuoteState] = useState({ open: false, machine: '' });

  const openQuote = (machine = '') => setQuoteState({ open: true, machine });
  const closeQuote = () => setQuoteState((s) => ({ ...s, open: false }));

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageLoader />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollProgress />

      <Header onOpenQuote={openQuote} />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage onOpenQuote={openQuote} />} />
          <Route path="/about" element={<AboutPage onOpenQuote={openQuote} />} />
          <Route path="/solutions" element={<SolutionsPage onOpenQuote={openQuote} />} />
          <Route path="/solutions/:categoryId" element={<CategoryPage onOpenQuote={openQuote} />} />
          <Route path="/machine/:machineId" element={<MachineDetailPage onOpenQuote={openQuote} />} />
          <Route path="/conveyors" element={<ConveyorsPage onOpenQuote={openQuote} />} />
          <Route path="/clientele" element={<ClientelePage onOpenQuote={openQuote} />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:postId" element={<BlogDetailPage />} />
          <Route path="/admin" element={<BlogAdminPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {SEO_LANDING_PAGES.map((seoPage) => (
            <Route
              key={seoPage.path}
              path={seoPage.path}
              element={<SeoLandingPage page={seoPage} />}
            />
          ))}
          <Route path="*" element={<HomePage onOpenQuote={openQuote} />} />
        </Routes>
      </main>

      <Footer />
      <WhatsAppFloat />
      <QuoteDialog open={quoteState.open} initialMachine={quoteState.machine} onClose={closeQuote} />
    </BrowserRouter>
  );
}
