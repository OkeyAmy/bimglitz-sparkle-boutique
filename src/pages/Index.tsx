import React from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import FeaturedCollections from '@/components/FeaturedCollections';
import BestSellers from '@/components/BestSellers';
import AboutPreview from '@/components/AboutPreview';
import CustomerReviews from '@/components/CustomerReviews';
import InstagramPreview from '@/components/InstagramPreview';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturedCollections />
      <BestSellers />
      <AboutPreview />
      <CustomerReviews />
      <InstagramPreview />
      <Footer />
    </div>
  );
};

export default Index;
