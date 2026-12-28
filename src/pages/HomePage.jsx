import { useLanguage } from '../hooks/useAppContexts';
import { HeroSection } from '../components/HeroSection';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { FeaturedFavorite } from '../components/FeaturedFavorite';
import { CategoriesSection } from '../components/CategoriesSection';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { AboutPreview } from '../components/AboutPreview';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { StatsSection } from '../components/StatsSection';
import { CraftExperience } from '../components/CraftExperience';
import { SupportHighlight } from '../components/SupportHighlight';
import { DrinksShowcase } from '../components/DrinksShowcase';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { GallerySection } from '../components/GallerySection';
import { FinalCTA } from '../components/FinalCTA';
import '../components/HomeSections.css';
import '../components/HomeSectionsExtended.css';

export function HomePage({ reviews, onOpenReviews }) {
  const { t } = useLanguage();

  return (
    <main className="page-fade-in">
      <HeroSection />
      <MarqueeTicker text={t.home.marquee} />
      <FeaturedFavorite />
      <CategoriesSection />
      <FeaturedProducts />
      <AboutPreview />
      <WhyChooseUs />
      <StatsSection onOpenReviews={onOpenReviews} />
      <CraftExperience />
      <SupportHighlight />
      <DrinksShowcase />
      <TestimonialsSection reviews={reviews} onOpenReviews={onOpenReviews} />
      <GallerySection />
      <FinalCTA />
    </main>
  );
}
