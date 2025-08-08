import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Instagram, 
  Facebook, 
  MessageCircle,
  Send
} from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Speak with our jewelry consultants',
      details: '+1 (234) 567-8900',
      action: 'Call Now',
      href: 'tel:+1234567890'
    },
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Send us your questions anytime',
      details: 'hello@bimglitz.com',
      action: 'Send Email',
      href: 'mailto:hello@bimglitz.com'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with us in real-time',
      details: 'Available 9 AM - 6 PM EST',
      action: 'Start Chat',
      href: '#'
    },
    {
      icon: Instagram,
      title: 'Social Media',
      description: 'Follow us for daily inspiration',
      details: '@bim_glitz',
      action: 'Follow Us',
      href: 'https://instagram.com/bim_glitz'
    }
  ];

  const storeLocations = [
    {
      name: 'New York Flagship',
      address: '123 Luxury Avenue, Diamond District, NY 10001',
      phone: '+1 (234) 567-8900',
      hours: 'Mon-Sat: 10 AM - 7 PM, Sun: 12 PM - 6 PM'
    },
    {
      name: 'London Boutique',
      address: '45 Bond Street, Mayfair, London W1S 4AE',
      phone: '+44 20 7123 4567',
      hours: 'Mon-Sat: 10 AM - 6 PM, Sun: 12 PM - 5 PM'
    },
    {
      name: 'Tokyo Showroom',
      address: '2-3-1 Ginza, Chuo City, Tokyo 104-0061',
      phone: '+81 3-1234-5678',
      hours: 'Mon-Sun: 11 AM - 8 PM'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-champagne to-pearl">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-charcoal mb-6">
            Get in
            <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-xl text-charcoal/80 leading-relaxed">
            We're here to help you find the perfect piece or answer any questions 
            about our jewelry collections and services.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <Card key={index} className="luxury-card hover-lift text-center group">
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gold/20 rounded-full flex items-center justify-center group-hover:bg-gold/30 transition-colors">
                    <method.icon className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-charcoal mb-2">
                    {method.title}
                  </h3>
                  <p className="text-charcoal/70 text-sm mb-3">
                    {method.description}
                  </p>
                  <p className="text-gold font-medium mb-4">
                    {method.details}
                  </p>
                  <Button variant="elegant" size="sm" className="w-full group">
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-24 bg-pearl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-display font-bold text-charcoal mb-6">
                Send Us a Message
              </h2>
              <p className="text-charcoal/70 mb-8">
                Have a question about our jewelry or need assistance with an order? 
                We'd love to hear from you.
              </p>

              <Card className="luxury-card">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Your first name" className="mt-2" />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Your last name" className="mt-2" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="your@email.com" className="mt-2" />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number (Optional)</Label>
                      <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" className="mt-2" />
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="How can we help you?" className="mt-2" />
                    </div>

                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us more about your inquiry..."
                        className="mt-2 min-h-[120px]"
                      />
                    </div>

                    <Button variant="luxury" size="lg" className="w-full group">
                      Send Message
                      <Send className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Store Locations */}
            <div>
              <h2 className="text-3xl font-display font-bold text-charcoal mb-6">
                Visit Our Stores
              </h2>
              <p className="text-charcoal/70 mb-8">
                Experience our jewelry in person at one of our luxury boutiques worldwide.
              </p>

              <div className="space-y-6">
                {storeLocations.map((store, index) => (
                  <Card key={index} className="luxury-card hover-lift">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3">
                        <MapPin className="h-5 w-5 text-gold" />
                        <span className="text-charcoal">{store.name}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-4 w-4 text-charcoal/60 mt-1 flex-shrink-0" />
                        <span className="text-charcoal/80 text-sm">{store.address}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-charcoal/60" />
                        <span className="text-charcoal/80 text-sm">{store.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="h-4 w-4 text-charcoal/60" />
                        <span className="text-charcoal/80 text-sm">{store.hours}</span>
                      </div>
                      <Button variant="elegant" size="sm" className="mt-4">
                        Get Directions
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-charcoal mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-charcoal/70">
              Quick answers to common questions about our jewelry and services.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: 'Do you offer custom jewelry design?',
                answer: 'Yes! We specialize in creating bespoke pieces tailored to your vision. Our design consultations are complimentary, and we work closely with you throughout the entire process.'
              },
              {
                question: 'What is your return policy?',
                answer: 'We offer a 30-day return policy for all purchases in original condition. Custom pieces have different terms, which we discuss during the design process.'
              },
              {
                question: 'Do you provide certificates for diamonds?',
                answer: 'Absolutely. All our diamonds come with certificates from reputable grading institutes like GIA, ensuring authenticity and quality.'
              },
              {
                question: 'How do I care for my jewelry?',
                answer: 'We provide detailed care instructions with every purchase. Generally, store pieces separately, clean gently with appropriate solutions, and have them professionally inspected annually.'
              }
            ].map((faq, index) => (
              <Card key={index} className="luxury-card">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-charcoal mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-charcoal/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;