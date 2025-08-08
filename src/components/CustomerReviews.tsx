import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const CustomerReviews = () => {
  const [currentReview, setCurrentReview] = useState(0);
  
  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'New York, NY',
      rating: 5,
      text: 'Absolutely stunning craftsmanship! My engagement ring from Bim_glitz exceeded all expectations. The attention to detail is remarkable, and the customer service was exceptional throughout the entire process.',
      product: 'Diamond Engagement Ring',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b3fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 2,
      name: 'Michael Chen',
      location: 'Los Angeles, CA',
      rating: 5,
      text: 'I purchased a necklace for my wife\'s anniversary, and she was speechless. The quality is unmatched, and the piece truly feels like a family heirloom. Worth every penny!',
      product: 'Emerald Pendant Necklace',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      location: 'Miami, FL',
      rating: 5,
      text: 'The earrings I ordered arrived beautifully packaged and looked even more gorgeous in person. Bim_glitz has become my go-to for all special occasions. Highly recommend!',
      product: 'Sapphire Drop Earrings',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 4,
      name: 'David Williams',
      location: 'Chicago, IL',
      rating: 5,
      text: 'Outstanding experience from start to finish. The team helped me design a custom piece that perfectly captured what I had envisioned. True artists at work!',
      product: 'Custom Wedding Band',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }, (_, i) => (
      <Star key={i} className="h-5 w-5 text-gold fill-gold" />
    ));
  };

  return (
    <section className="py-24 bg-deep-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-gold rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-gold-light rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-3/4 left-3/4 w-16 h-16 border border-champagne rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            What Our Customers
            <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
              Are Saying
            </span>
          </h2>
          <p className="text-lg text-pearl/80 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our valued customers 
            have to say about their Bim_glitz experience.
          </p>
        </div>

        {/* Reviews Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-md border-gold/20 luxury-card">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                {/* Customer Photo */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gold">
                    <img
                      src={reviews[currentReview].image}
                      alt={reviews[currentReview].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Review Content */}
                <div className="flex-1 text-center md:text-left">
                  <Quote className="h-8 w-8 text-gold mb-4 mx-auto md:mx-0" />
                  
                  <blockquote className="text-lg md:text-xl text-white leading-relaxed mb-6">
                    "{reviews[currentReview].text}"
                  </blockquote>

                  {/* Rating */}
                  <div className="flex justify-center md:justify-start space-x-1 mb-4">
                    {renderStars(reviews[currentReview].rating)}
                  </div>

                  {/* Customer Info */}
                  <div>
                    <div className="font-display font-semibold text-gold text-lg">
                      {reviews[currentReview].name}
                    </div>
                    <div className="text-pearl/70 text-sm mb-2">
                      {reviews[currentReview].location}
                    </div>
                    <div className="text-gold/80 text-sm">
                      Purchased: {reviews[currentReview].product}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentReview(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentReview
                    ? 'bg-gold w-8'
                    : 'bg-gold/30 hover:bg-gold/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl font-display font-bold text-gold mb-2">4.9</div>
            <div className="text-pearl/70">Average Rating</div>
            <div className="flex justify-center space-x-1 mt-2">
              {renderStars(5)}
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-display font-bold text-gold mb-2">1,200+</div>
            <div className="text-pearl/70">Happy Customers</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-display font-bold text-gold mb-2">98%</div>
            <div className="text-pearl/70">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;