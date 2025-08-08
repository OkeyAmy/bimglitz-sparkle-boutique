import React from 'react';
import { Button } from '@/components/ui/button';
import { Instagram, ExternalLink } from 'lucide-react';

const InstagramPreview = () => {
  const instagramPosts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      likes: 1234,
      caption: 'Sparkling moments ✨'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1588444837495-d6afc4e7ebbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      likes: 892,
      caption: 'Crafted with love 💎'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      likes: 1567,
      caption: 'Timeless elegance'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      likes: 743,
      caption: 'Behind the scenes ✨'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      likes: 2134,
      caption: 'New collection preview'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1588444837495-d6afc4e7ebbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      likes: 1876,
      caption: 'Golden hour magic ✨'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-pearl to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Instagram className="h-8 w-8 text-gold" />
            <h2 className="text-4xl md:text-5xl font-display font-bold text-charcoal">
              Follow Our
              <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                Journey
              </span>
            </h2>
          </div>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-8">
            Get inspired by our latest creations, behind-the-scenes moments, 
            and customer stories on Instagram.
          </p>
          
          <Button variant="luxury" size="lg" className="group">
            <Instagram className="mr-2 h-5 w-5" />
            Follow @bim_glitz
            <ExternalLink className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <div
              key={post.id}
              className="relative aspect-square group cursor-pointer overflow-hidden rounded-lg luxury-card hover-lift"
              onClick={() => window.open('https://instagram.com/bim_glitz', '_blank')}
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center space-x-2 text-white text-sm">
                    <Instagram className="h-4 w-4" />
                    <span>{post.likes.toLocaleString()} likes</span>
                  </div>
                  <p className="text-white text-xs mt-1 line-clamp-2">
                    {post.caption}
                  </p>
                </div>
                
                <div className="absolute top-4 right-4">
                  <ExternalLink className="h-5 w-5 text-white/80" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-charcoal/70 mb-4">
            Tag us in your photos for a chance to be featured!
          </p>
          <div className="inline-flex items-center space-x-2 text-gold font-semibold">
            <span>#BimGlitzJewelry</span>
            <span>#LuxuryJewelry</span>
            <span>#HandcraftedBeauty</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramPreview;