import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import ringsImage from '@/assets/rings-collection.jpg';
import necklacesImage from '@/assets/necklaces-collection.jpg';
import earringsImage from '@/assets/earrings-collection.jpg';
import braceletsImage from '@/assets/bracelets-collection.jpg';

const FeaturedCollections = () => {
  const collections = [
    {
      title: 'Rings',
      description: 'Timeless elegance for every occasion',
      image: ringsImage,
      count: '120+ Pieces',
      accent: 'emerald'
    },
    {
      title: 'Necklaces',
      description: 'Statement pieces that captivate',
      image: necklacesImage,
      count: '85+ Pieces',
      accent: 'ruby'
    },
    {
      title: 'Earrings',
      description: 'Delicate beauty meets bold design',
      image: earringsImage,
      count: '95+ Pieces',
      accent: 'sapphire'
    },
    {
      title: 'Bracelets',
      description: 'Sophisticated charm for your wrist',
      image: braceletsImage,
      count: '70+ Pieces',
      accent: 'gold'
    }
  ];

  const getAccentColor = (accent: string) => {
    switch (accent) {
      case 'emerald': return 'text-emerald border-emerald';
      case 'ruby': return 'text-ruby border-ruby';
      case 'sapphire': return 'text-sapphire border-sapphire';
      default: return 'text-gold border-gold';
    }
  };

  return (
    <section className="py-24 bg-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-6">
            Explore Our
            <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
              Collections
            </span>
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Each piece in our collection tells a story of craftsmanship, 
            passion, and timeless beauty that transcends generations.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection, index) => (
            <Card key={collection.title} className="luxury-card hover-lift group cursor-pointer overflow-hidden">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Floating Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm border ${getAccentColor(collection.accent)} text-xs font-semibold`}>
                  {collection.count}
                </div>
                
                {/* Hover Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button variant="hero" size="sm" className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-display font-semibold text-charcoal mb-2">
                  {collection.title}
                </h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">
                  {collection.description}
                </p>
                
                <div className="mt-4 flex items-center text-gold text-sm font-medium group-hover:text-gold-dark transition-colors">
                  Explore Collection
                  <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button variant="luxury" size="lg" className="group">
            View All Collections
            <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;