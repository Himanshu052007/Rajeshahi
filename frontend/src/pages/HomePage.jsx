import { HelmetProvider, Helmet } from 'react-helmet-async';
import HeroSection from '../components/home/HeroSection';
import CategorySection from '../components/home/CategorySection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import AboutBanner from '../components/home/AboutBanner';
import TestimonialsSection from '../components/home/TestimonialsSection';
import NewsletterSection from '../components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Rajeshahi — Men's Ethnic Store | Tradition. Elegance. Royalty.</title>
        <meta
          name="description"
          content="Shop premium men's ethnic wear at Rajeshahi — Kurtas, Sherwanis, Nehru Jackets and more. Located in Jalgaon."
        />
      </Helmet>

      <HeroSection />
      <CategorySection />
      <FeaturedProducts />
      <AboutBanner />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
