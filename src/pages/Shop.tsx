import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Star, Heart, ShoppingBag, Eye, Filter } from 'lucide-react';

const Shop = () => {
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const products = [
    {
      id: 1,
      name: 'Celestial Diamond Ring',
      price: 2499,
      originalPrice: 2999,
      category: 'rings',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 5,
      reviews: 127,
      isNew: false,
      onSale: true
    },
    {
      id: 2,
      name: 'Emerald Elegance Necklace',
      price: 3299,
      category: 'necklaces',
      image: 'https://images.unsplash.com/photo-1588444837495-d6afc4e7ebbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.9,
      reviews: 89,
      isNew: true,
      onSale: false
    },
    {
      id: 3,
      name: 'Golden Sunset Earrings',
      price: 1899,
      originalPrice: 2199,
      category: 'earrings',
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.8,
      reviews: 156,
      isNew: false,
      onSale: true
    },
    // Add more products as needed
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'rings', label: 'Rings' },
    { value: 'necklaces', label: 'Necklaces' },
    { value: 'earrings', label: 'Earrings' },
    { value: 'bracelets', label: 'Bracelets' },
  ];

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
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-r from-pearl to-champagne">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-charcoal mb-4">
              Luxury
              <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                Collection
              </span>
            </h1>
            <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
              Discover our complete range of handcrafted jewelry pieces, 
              each designed to tell your unique story.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="luxury-card p-6 sticky top-24">
              <div className="flex items-center space-x-2 mb-6">
                <Filter className="h-5 w-5 text-gold" />
                <h3 className="font-display font-semibold text-charcoal">Filters</h3>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-charcoal mb-3">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-charcoal mb-3">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={5000}
                  min={0}
                  step={100}
                  className="mb-4"
                />
              </div>

              {/* Material Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-charcoal mb-3">Material</label>
                <div className="space-y-2">
                  {['Gold', 'Silver', 'Platinum', 'Rose Gold'].map((material) => (
                    <label key={material} className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-platinum" />
                      <span className="text-sm text-charcoal/80">{material}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Button variant="luxury" className="w-full">
                Apply Filters
              </Button>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort Options */}
            <div className="flex items-center justify-between mb-8">
              <div className="text-charcoal/70">
                Showing {products.length} of {products.length} products
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {products.map((product) => (
                <Card key={product.id} className="luxury-card hover-lift group overflow-hidden relative">
                  {/* Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
                    {product.isNew && (
                      <Badge className="bg-emerald text-white">New</Badge>
                    )}
                    {product.onSale && (
                      <Badge className="bg-ruby text-white">Sale</Badge>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>

                  {/* Product Image */}
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Quick Actions */}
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
                    <h3 className="text-lg font-display font-semibold text-charcoal mb-3">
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

                    {/* Add to Cart */}
                    <Button variant="luxury" className="w-full group">
                      Add to Cart
                      <ShoppingBag className="ml-2 h-4 w-4 transform group-hover:scale-110 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="elegant" size="lg">
                Load More Products
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Shop;