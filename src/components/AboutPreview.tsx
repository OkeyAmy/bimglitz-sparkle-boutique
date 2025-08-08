import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Heart, Sparkles } from 'lucide-react';

const AboutPreview = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-champagne to-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-6">
                The Art of
                <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                  Timeless Beauty
                </span>
              </h2>
              <p className="text-lg text-charcoal/80 leading-relaxed mb-6">
                At Bim_glitz, we believe that every piece of jewelry tells a story. 
                For over 15 years, we've been crafting exceptional pieces that capture 
                life's most precious moments and transform them into eternal treasures.
              </p>
              <p className="text-lg text-charcoal/80 leading-relaxed">
                Our master artisans combine traditional techniques with contemporary 
                design, using only the finest materials to create jewelry that transcends 
                trends and becomes part of your legacy.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gold/20 rounded-full flex items-center justify-center">
                  <Award className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Master Craftsmanship</h3>
                <p className="text-sm text-charcoal/70">Handcrafted by skilled artisans</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gold/20 rounded-full flex items-center justify-center">
                  <Heart className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Passionate Design</h3>
                <p className="text-sm text-charcoal/70">Every piece tells your story</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gold/20 rounded-full flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-gold" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Finest Materials</h3>
                <p className="text-sm text-charcoal/70">Premium gold, diamonds & gems</p>
              </div>
            </div>

            <Button variant="luxury" size="lg" className="group">
              Discover Our Story
              <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Image Collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-lg overflow-hidden luxury-card hover-lift">
                  <img
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Jewelry crafting process"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-lg overflow-hidden luxury-card hover-lift">
                  <img
                    src="https://images.unsplash.com/photo-1588444837495-d6afc4e7ebbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Luxury jewelry workshop"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="aspect-[4/3] rounded-lg overflow-hidden luxury-card hover-lift">
                  <img
                    src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Fine jewelry materials"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden luxury-card hover-lift">
                  <img
                    src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                    alt="Artisan at work"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-gold">
              <div className="text-center">
                <div className="text-2xl font-bold text-gold">15+</div>
                <div className="text-xs text-charcoal font-medium">Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;