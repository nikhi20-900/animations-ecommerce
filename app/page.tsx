import HeroSection from '@/components/home/HeroSection';
import ScrollStory from '@/components/home/ScrollStory';
import FeatureSection from '@/components/home/FeatureSection';
import ColorVariants from '@/components/home/ColorVariants';
import LifestyleSection from '@/components/home/LifestyleSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import BrandStory from '@/components/home/BrandStory';

export default function Home() {
    return (
        <>
            {/* 1. Cinematic Hero */}
            <HeroSection />

            {/* 2. Scroll Storytelling — FeatherLight Foam */}
            <ScrollStory />

            {/* 3. Apple-style Feature Blocks */}
            <FeatureSection />

            {/* 4. Interactive Color Variant Switcher */}
            <ColorVariants />

            {/* 5. Lifestyle Mosaic */}
            <LifestyleSection />

            {/* 6. Featured Product Grid */}
            <FeaturedProducts />

            {/* 7. Brand Story */}
            <BrandStory />
        </>
    );
}
