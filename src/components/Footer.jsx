import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-maroon text-palm relative overflow-hidden">
      {/* Decorative Top Border */}
      <div className="h-2 w-full bg-gold"></div>
      
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5 bg-[url('/src/assets/nataraja_motif.png')] bg-center bg-no-repeat bg-contain"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          {/* Academy Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-gold">Srutilaya</h3>
            <p className="font-sans text-sm leading-relaxed text-palm/80">
              Preserving the sacred tradition of Bharatanatyam through discipline, devotion, and rigorous training in the authentic South Indian parampara.
            </p>
            <div className="flex justify-center md:justify-start space-x-4 pt-4 text-gold">
              <a href="#" className="hover:text-palm transition-colors"><FaFacebook size={20} /></a>
              <a href="#" className="hover:text-palm transition-colors"><FaInstagram size={20} /></a>
              <a href="#" className="hover:text-palm transition-colors"><FaYoutube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl text-gold">Explore</h4>
            <ul className="space-y-2 font-sans text-sm text-palm/80">
              <li><Link to="/about" className="hover:text-gold transition-colors">Our Heritage</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/events" className="hover:text-gold transition-colors">Upcoming Events</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl text-gold">Contact</h4>
            <div className="space-y-3 font-sans text-sm text-palm/80 flex flex-col items-center md:items-start">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-gold shrink-0" />
                <span>108 Temple Road, Cultural District, Chennai</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-gold shrink-0" />
                <span>namaskaram@srutilaya.edu</span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gold/20 text-center font-sans text-xs text-palm/60">
          <p>&copy; {new Date().getFullYear()} Srutilaya Bharatanatyam Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
