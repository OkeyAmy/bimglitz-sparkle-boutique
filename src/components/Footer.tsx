import React from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin, 
  Heart,
  Sparkles 
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-display font-bold bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent mb-4">
                  Bim_glitz
                </h3>
                <p className="text-pearl/80 leading-relaxed">
                  Crafting timeless elegance since 2008. Every piece tells a story, 
                  every moment becomes a treasure.
                </p>
              </div>
              
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" className="text-gold hover:text-gold-light hover:bg-gold/10">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gold hover:text-gold-light hover:bg-gold/10">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gold hover:text-gold-light hover:bg-gold/10">
                  <Twitter className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-gold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  'Shop All',
                  'New Arrivals',
                  'Best Sellers',
                  'Collections',
                  'Custom Design',
                  'Gift Cards'
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-pearl/80 hover:text-gold transition-colors duration-200 hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Care */}
            <div>
              <h4 className="text-lg font-semibold text-gold mb-6">Customer Care</h4>
              <ul className="space-y-3">
                {[
                  'Contact Us',
                  'Size Guide',
                  'Care Instructions',
                  'Returns & Exchanges',
                  'Shipping Info',
                  'FAQ'
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-pearl/80 hover:text-gold transition-colors duration-200 hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-gold mb-6">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-gold mt-1 flex-shrink-0" />
                  <div className="text-pearl/80 text-sm">
                    123 Luxury Avenue<br />
                    Diamond District<br />
                    New York, NY 10001
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gold" />
                  <a
                    href="tel:+1234567890"
                    className="text-pearl/80 hover:text-gold transition-colors duration-200"
                  >
                    +1 (234) 567-8900
                  </a>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gold" />
                  <a
                    href="mailto:hello@bimglitz.com"
                    className="text-pearl/80 hover:text-gold transition-colors duration-200"
                  >
                    hello@bimglitz.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="border-pearl/20" />

        {/* Newsletter Signup */}
        <div className="py-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="h-6 w-6 text-gold" />
              <h4 className="text-xl font-display font-semibold text-gold">
                Stay in the Sparkle
              </h4>
              <Sparkles className="h-6 w-6 text-gold" />
            </div>
            
            <p className="text-pearl/80 mb-6">
              Be the first to know about new collections, exclusive offers, and jewelry care tips.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-gold/30 text-white placeholder-pearl/60 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
              />
              <Button variant="luxury" className="px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <Separator className="border-pearl/20" />

        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-1 text-pearl/60 text-sm">
              <span>© {currentYear} Bim_glitz. Made with</span>
              <Heart className="h-4 w-4 text-ruby fill-ruby" />
              <span>for jewelry lovers worldwide.</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-pearl/60 hover:text-gold transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-pearl/60 hover:text-gold transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-pearl/60 hover:text-gold transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;