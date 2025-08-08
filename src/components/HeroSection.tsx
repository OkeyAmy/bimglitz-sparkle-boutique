import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroImage from '@/assets/hero-jewelry.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury Jewelry Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-black/70 via-deep-black/40 to-transparent"></div>
      </div>

      {/* Floating Sparkles */}
      <div className="absolute inset-0 z-10">
        <Sparkles className="absolute top-1/4 left-1/4 h-6 w-6 text-gold animate-pulse" />
        <Sparkles className="absolute top-3/4 right-1/4 h-4 w-4 text-gold-light animate-pulse delay-1000" />
        <Sparkles className="absolute top-1/2 right-1/3 h-5 w-5 text-champagne animate-pulse delay-500" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-medium backdrop-blur-sm border border-gold/30 animate-shimmer">
              ✨ New Collection Available
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            Luxury
            <span className="block bg-gradient-to-r from-gold via-gold-light to-champagne bg-clip-text text-transparent">
              Redefined
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-pearl/90 mb-8 leading-relaxed">
            Discover our exquisite collection of handcrafted jewelry that captures 
            the essence of elegance and sophistication.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" className="group">
              Shop Collection
              <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button variant="elegant" size="lg" className="group">
              View Lookbook
              <Sparkles className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
            </Button>
          </div>
          
          <div className="mt-12 flex items-center space-x-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-gold">500+</div>
              <div className="text-sm text-pearl/70">Unique Pieces</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gold">15+</div>
              <div className="text-sm text-pearl/70">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gold">1000+</div>
              <div className="text-sm text-pearl/70">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gold rounded-full animate-bounce mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;