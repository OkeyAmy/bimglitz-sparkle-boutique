import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Heart, Sparkles, Users, Globe, Shield } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We never compromise on quality, ensuring every piece meets the highest standards of craftsmanship.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our love for jewelry design drives us to create pieces that capture emotion and tell stories.'
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'We blend traditional techniques with modern design to create truly unique and timeless pieces.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in building lasting relationships with our customers and celebrating their special moments.'
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description: 'We are committed to ethical sourcing and sustainable practices in every aspect of our business.'
    },
    {
      icon: Shield,
      title: 'Trust',
      description: 'Transparency and integrity guide everything we do, from sourcing to customer service.'
    }
  ];

  const timeline = [
    {
      year: '2008',
      title: 'The Beginning',
      description: 'Founded by master jeweler Maria Bim with a vision to create timeless luxury pieces.'
    },
    {
      year: '2012',
      title: 'First Boutique',
      description: 'Opened our flagship store in New York\'s prestigious Diamond District.'
    },
    {
      year: '2016',
      title: 'Global Expansion',
      description: 'Launched international shipping and opened locations in London and Tokyo.'
    },
    {
      year: '2020',
      title: 'Digital Innovation',
      description: 'Embraced e-commerce with virtual consultations and AR try-on technology.'
    },
    {
      year: '2023',
      title: 'Sustainable Future',
      description: 'Achieved carbon neutrality and launched our ethically sourced collection.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-deep-black via-charcoal to-deep-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-gold rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-gold-light rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Our
            <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
              Story
            </span>
          </h1>
          <p className="text-xl text-pearl/90 leading-relaxed max-w-3xl mx-auto">
            For over 15 years, Bim_glitz has been at the forefront of luxury jewelry design, 
            creating pieces that capture the essence of elegance and sophistication.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 bg-pearl">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold text-charcoal mb-8">
            Our Mission
          </h2>
          <p className="text-xl text-charcoal/80 leading-relaxed mb-12">
            "To create extraordinary jewelry that celebrates life's most precious moments, 
            combining traditional craftsmanship with innovative design to craft pieces 
            that become part of your story for generations to come."
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gold mb-2">15+</div>
              <div className="text-charcoal/70">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gold mb-2">10,000+</div>
              <div className="text-charcoal/70">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gold mb-2">500+</div>
              <div className="text-charcoal/70">Unique Designs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-charcoal mb-6">
              Our Values
            </h2>
            <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
              These core principles guide every decision we make and every piece we create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="luxury-card hover-lift text-center p-8">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gold/20 rounded-full flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-charcoal">
                    {value.title}
                  </h3>
                  <p className="text-charcoal/70 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gradient-to-br from-champagne to-pearl">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-charcoal mb-6">
              Our Journey
            </h2>
            <p className="text-lg text-charcoal/70">
              Milestones that have shaped Bim_glitz into the luxury brand it is today.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gold"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-start space-x-8">
                  <div className="flex-shrink-0 w-16 h-16 bg-gold rounded-full flex items-center justify-center text-deep-black font-bold shadow-gold">
                    {item.year}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="text-xl font-display font-semibold text-charcoal mb-2">
                      {item.title}
                    </h3>
                    <p className="text-charcoal/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-charcoal mb-6">
              Meet Our Artisans
            </h2>
            <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
              The talented individuals behind every Bim_glitz masterpiece.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Maria Bim',
                role: 'Founder & Head Designer',
                image: 'https://images.unsplash.com/photo-1494790108755-2616b612b3fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                bio: 'With over 20 years of experience, Maria founded Bim_glitz with a vision to revolutionize luxury jewelry design.'
              },
              {
                name: 'Alessandro Rossi',
                role: 'Master Craftsman',
                image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                bio: 'Alessandro brings traditional Italian goldsmithing techniques to create pieces of unparalleled quality.'
              },
              {
                name: 'Sophie Chen',
                role: 'Creative Director',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
                bio: 'Sophie leads our design team, bringing fresh perspectives and innovative concepts to every collection.'
              }
            ].map((member, index) => (
              <Card key={index} className="luxury-card hover-lift overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-display font-semibold text-charcoal mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gold font-medium mb-3">{member.role}</p>
                  <p className="text-charcoal/70 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-deep-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Ready to Find Your
            <span className="block bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
              Perfect Piece?
            </span>
          </h2>
          <p className="text-xl text-pearl/90 mb-8">
            Explore our collections and discover jewelry that tells your unique story.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="luxury" size="lg">
              Shop Collection
            </Button>
            <Button variant="hero" size="lg">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;