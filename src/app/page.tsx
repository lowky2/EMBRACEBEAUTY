import Navigation from '@/components/sections/navigation';
import Hero from '@/components/sections/hero';
import PortfolioGrid from '@/components/sections/portfolio-grid';
import ProductShowcase from '@/components/sections/product-showcase';
import AboutArtist from '@/components/sections/about-artist';
import Testimonials from '@/components/sections/testimonials';
import SocialFeed from '@/components/sections/social-feed';
import InstagramFeed from '@/components/sections/instagram-feed';
import Footer from '@/components/sections/footer';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <PortfolioGrid />
      <ProductShowcase />
      <AboutArtist />
      <SocialFeed />
      <Testimonials />
      <InstagramFeed />
      <Footer />
    </main>
  );
}