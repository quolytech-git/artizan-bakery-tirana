import { useLanguage, useReviews } from '../hooks/useAppContexts';
import { HeroSection } from '../components/HeroSection';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { FeaturedFavorite } from '../components/FeaturedFavorite';
import { CategoriesSection } from '../components/CategoriesSection';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { PairingsSection } from '../components/PairingsSection';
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

export function HomePage() {
  const { t } = useLanguage();
  const { reviews, openReviewsModal } = useReviews();

  return (
    <main className="page-fade-in">
      <HeroSection />
      <MarqueeTicker text={t.home.marquee} />
      <FeaturedFavorite />
      <CategoriesSection />
      <FeaturedProducts />
      <PairingsSection />
      <AboutPreview />
      <WhyChooseUs />
      <StatsSection onOpenReviews={openReviewsModal} />
      <CraftExperience />
      <SupportHighlight />
      <DrinksShowcase />
      <TestimonialsSection reviews={reviews} onOpenReviews={openReviewsModal} />
      <GallerySection />
      <FinalCTA />
    </main>
  );
}
