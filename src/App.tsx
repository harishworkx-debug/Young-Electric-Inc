import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import ServicePage from '@/pages/ServicePage';
import LocationPage from '@/pages/LocationPage';
import ContactPage from '@/pages/ContactPage';
import AboutPage from '@/pages/AboutPage';
import FAQPage from '@/pages/FAQPage';
import ReviewsPage from '@/pages/ReviewsPage';
import BlogPage from '@/pages/BlogPage';
import BlogPostPage from '@/pages/BlogPostPage';
import LocationsDirectoryPage from '@/pages/LocationsDirectoryPage';
import NotFoundPage from '@/pages/NotFoundPage';
import { services, locations } from '@/data/siteData';
import { locationGroups } from '@/data/directoryLocations';

export function AppContent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/" element={<AboutPage />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/faqs/" element={<FAQPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/reviews/" element={<ReviewsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/blog/:slug/" element={<BlogPostPage />} />
          <Route path="/locations" element={<LocationsDirectoryPage />} />
          <Route path="/locations/" element={<LocationsDirectoryPage />} />
          {locationGroups.map((group) => (
            <Route
              key={group.slug}
              path={`/locations/${group.slug}`}
              element={<LocationsDirectoryPage groupSlug={group.slug} />}
            />
          ))}
          {locationGroups.map((group) => (
            <Route
              key={`${group.slug}-slash`}
              path={`/locations/${group.slug}/`}
              element={<LocationsDirectoryPage groupSlug={group.slug} />}
            />
          ))}

          {/* Service pages */}
          {services.map((service) => (
            <Route
              key={service.slug}
              path={`/${service.slug}`}
              element={<ServicePage service={service} />}
            />
          ))}
          {services.map((service) => (
            <Route
              key={`${service.slug}-slash`}
              path={`/${service.slug}/`}
              element={<ServicePage service={service} />}
            />
          ))}

          {/* Location pages: /electrician-[location] */}
          {locations.map((loc) => (
            <Route
              key={`elec-${loc.slug}`}
              path={`/electrician-${loc.slug}`}
              element={<LocationPage location={loc} pageType="electrician" />}
            />
          ))}
          {locations.map((loc) => (
            <Route
              key={`elec-${loc.slug}-slash`}
              path={`/electrician-${loc.slug}/`}
              element={<LocationPage location={loc} pageType="electrician" />}
            />
          ))}

          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}
