import React from 'react';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-plant-dark text-plant-tint pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white">Plant Zon</h3>
            <p className="text-plant-mint text-sm leading-relaxed">
              Bringing nature closer to your home. We specialize in exotic, air-purifying, and pet-friendly plants to liven up your space.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-plant-mint">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#/shop" className="hover:text-white transition">Shop All</a></li>
              <li><a href="#" className="hover:text-white transition">Care Guide</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-plant-mint">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0" />
                <span>123 Botanical Garden Ave,<br />Green City, GC 40404</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0" />
                <span>hello@plantzon.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4">Newsletter</h4>
            <p className="text-sm text-plant-mint mb-4">Subscribe for plant care tips and exclusive offers.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 px-4 py-2 rounded-l-lg bg-plant-primary border-none focus:ring-1 focus:ring-plant-mint text-white placeholder-plant-mint/70"
              />
              <button className="px-4 py-2 bg-floral-coral hover:bg-floral-coral/90 text-white rounded-r-lg font-medium transition">
                Join
              </button>
            </div>
            <div className="flex gap-4 mt-6">
              <Instagram className="h-5 w-5 cursor-pointer hover:text-white" />
              <Facebook className="h-5 w-5 cursor-pointer hover:text-white" />
              <Twitter className="h-5 w-5 cursor-pointer hover:text-white" />
            </div>
          </div>

        </div>
        
        <div className="border-t border-plant-primary pt-8 text-center text-sm text-plant-mint">
          <p>&copy; {new Date().getFullYear()} Plant Zon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;