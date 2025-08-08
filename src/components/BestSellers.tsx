import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, ShoppingBag, Eye } from 'lucide-react';

const BestSellers = () => {
  const bestSellers = [
    {
      id: 1,
      name: 'Celestial Diamond Ring',
      price: 2499,
      originalPrice: 2999,
      image: '/api/placeholder/400/400',
      rating: 5,
      reviews: 127,
      badge: 'Best Seller',
      isNew: false,
      discount: 17
    },
    {
      id: 2,
      name: 'Emerald Elegance Necklace',
      price: 3299,
      originalPrice: null,
      image: '/api/placeholder/400/400',
      rating: 4.9,
      reviews: 89,
      badge: 'New',
      isNew: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Golden Sunset Earrings',
      price: 1899,
      originalPrice: 2199,
      image: '/api/placeholder/400/400',
      rating: 4.8,
      reviews: 156,
      badge: 'Limited',
      isNew: false,
      discount: 14
    },
    {
      id: 4,
      name: 'Royal Sapphire Bracelet',
      price: 2799,
      originalPrice: null,
      image: '/api/placeholder/400/400',
      rating: 5,
      reviews: 203,
      badge: 'Best Seller',
      isNew: false,
      discount: 0
    },
    {
      id: 5,
      name: 'Diamond Eternity Band',
      price: 1599,
      originalPrice: 1899,
      image: '/api/placeholder/400/400',
      rating: 4.9,
      reviews: 341,
      badge: 'Popular',
      isNew: false,
      discount: 16
    },
    {
      id: 6,
      name: 'Pearl Goddess Pendant',
      price: 2199,
      originalPrice: null,
      image: '/api/placeholder/400/400',
      rating: 4.7,
      reviews: 94,
      badge: 'New',
      isNew: true,
      discount: 0
    }
  ];

  const getBadgeVariant = (badge: string) => {
    switch (badge) {
      case 'Best Seller': return 'bg-ruby text-white';
      case 'New': return 'bg-emerald text-white';
      case 'Limited': return 'bg-sapphire text-white';
      case 'Popular': return 'bg-gold text-deep-black';
      default: return 'bg-charcoal text-white';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-gold fill-gold'
            : i < rating
            ? 'text-gold fill-gold/50'
            : 'text-platinum'
        }`}
      />
    ));
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-6">
            Customer
            <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
              Favorites
            </span>
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Discover the pieces our customers can't stop talking about. 
            These treasures have captured hearts worldwide.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((product) => (
            <Card key={product.id} className="luxury-card hover-lift group overflow-hidden relative">
              {/* Product Badge */}
              {product.badge && (
                <Badge className={`absolute top-4 left-4 z-10 ${getBadgeVariant(product.badge)} font-semibold`}>
                  {product.badge}
                </Badge>
              )}

              {/* Discount Badge */}
              {product.discount > 0 && (
                <Badge className="absolute top-4 right-4 z-10 bg-ruby text-white font-semibold">
                  -{product.discount}%
                </Badge>
              )}

              {/* Wishlist Button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-12 right-4 z-10 bg-white/90 backdrop-blur-sm hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <Heart className="h-4 w-4" />
              </Button>

              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-${1515562434982 + product.id}-a2ab9a5c4e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Quick Actions Overlay */}
                <div className="absolute inset-0 bg-deep-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-3">
                    <Button variant="hero" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Quick View
                    </Button>
                    <Button variant="luxury" size="sm">
                      <ShoppingBag className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex space-x-1">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-sm text-charcoal/60">
                    ({product.reviews})
                  </span>
                </div>

                {/* Product Name */}
                <h3 className="text-lg font-display font-semibold text-charcoal mb-3 line-clamp-2">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-xl font-bold text-charcoal">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-charcoal/50 line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <Button variant="luxury" className="w-full group">
                  Add to Cart
                  <ShoppingBag className="ml-2 h-4 w-4 transform group-hover:scale-110 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Button variant="elegant" size="lg" className="group">
            View All Best Sellers
            <Star className="ml-2 h-5 w-5 transform group-hover:rotate-12 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;