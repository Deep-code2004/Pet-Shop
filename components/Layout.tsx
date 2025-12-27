
import React, { useState, useEffect } from 'react';
/* Add missing Instagram and Facebook icon imports from lucide-react */
import { Menu, X, Phone, MapPin, Heart, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Pets', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-orange-50/30">
      {/* Header */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-full">
              <Heart className="text-white w-6 h-6" fill="white" />
            </div>
            <div>
              <span className={`text-xl font-bold block leading-none ${isScrolled ? 'text-orange-900' : 'text-orange-900'}`}>
                Maninagar Pet Shop
              </span>
              <span className="text-[10px] uppercase tracking-widest text-orange-600 font-semibold">Women Owned</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <a 
            href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
            className="hidden md:flex items-center gap-2 bg-orange-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-700 transition-all shadow-lg hover:shadow-orange-200"
          >
            <Phone size={18} />
            Call Now
          </a>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-orange-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden border-t">
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg text-gray-800 hover:text-orange-600 font-medium border-b border-gray-50 pb-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-2 bg-orange-600 text-white px-6 py-3 rounded-xl font-bold mt-4"
              >
                <Phone size={20} />
                Call Now
              </a>
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-orange-900 text-orange-50 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Heart className="text-orange-400 w-6 h-6" fill="currentColor" />
                <span className="text-xl font-bold">Maninagar Pet Shop</span>
              </div>
              <p className="text-orange-200/80 leading-relaxed">
                Your trusted 24/7 destination for healthy pets and premium pet care supplies in the heart of Ahmedabad. Women-owned and pet-loved.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 text-white underline decoration-orange-500 decoration-2 underline-offset-8">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-orange-400 transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-white underline decoration-orange-500 decoration-2 underline-offset-8">Hours</h4>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-orange-400" size={20} />
                <span>Open 24 Hours / 7 Days</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-orange-400" size={20} />
                <span className="text-sm">{BUSINESS_INFO.address}</span>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-white underline decoration-orange-500 decoration-2 underline-offset-8">Contact</h4>
              <a 
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 mb-4 hover:text-orange-400 transition-colors"
              >
                <Phone className="text-orange-400" size={20} />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <div className="flex gap-4 pt-4">
                <a href="#" className="bg-orange-800 p-3 rounded-full hover:bg-orange-700 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="bg-orange-800 p-3 rounded-full hover:bg-orange-700 transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-orange-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-orange-200/60">
            <p>© {new Date().getFullYear()} Maninagar Pet Shop. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Crafted for Pet Lovers in Ahmedabad</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        <a 
          href="https://wa.me/919316306632" 
          target="_blank" 
          className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce"
        >
          <MessageCircle size={28} />
        </a>
        <a 
          href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
          className="bg-orange-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center md:hidden"
        >
          <Phone size={28} />
        </a>
      </div>
    </div>
  );
};

export default Layout;
