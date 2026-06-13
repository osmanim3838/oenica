import Header from './components/Header';
import PromoBanner from './components/PromoBanner';
import ProductBadges from './components/ProductBadges';
import Hero from './components/Hero';
import ProductFeatures from './components/ProductFeatures';
import UserExperiences from './components/UserExperiences';
import CustomerReviews from './components/CustomerReviews';
import FeatureSections from './components/FeatureSection';
import WhyOenica from './components/WhyOenica';
import AboutOenica from './components/AboutOenica';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-oenica-cream">
      {/* Promo Banner */}
      <PromoBanner />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        {/* Product Badges Carousel */}
        <ProductBadges />

        {/* Hero Section - Main Product */}
        <Hero />

        {/* Product Features */}
        <ProductFeatures />

        {/* User Experiences Gallery */}
        <UserExperiences />

        {/* Customer Reviews */}
        <CustomerReviews />

        {/* Feature Sections - Alternating layout */}
        <FeatureSections />

        {/* Why Oenica - Benefits & Ingredients */}
        <WhyOenica />

        {/* About Oenica */}
        <AboutOenica />

        {/* Blog Section */}
        <BlogSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
