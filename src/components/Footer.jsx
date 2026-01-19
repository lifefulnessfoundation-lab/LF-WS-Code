import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-[#2C1810] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-8 h-8 text-[#D2691E]" />
              <span className="text-xl font-bold">Lifefulness Foundation</span>
            </div>
            <p className="text-gray-300 text-base leading-relaxed mb-4"></p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#8B4513] flex items-center justify-center hover:bg-[#D2691E] transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#8B4513] flex items-center justify-center hover:bg-[#D2691E] transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#8B4513] flex items-center justify-center hover:bg-[#D2691E] transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold text-[#D2691E] block mb-4">Quick Links</span>
            <div className="space-y-3">
              <Link to="/about" className="block text-gray-300 hover:text-white text-base transition-colors">About Us</Link>
              <Link to="/programs" className="block text-gray-300 hover:text-white text-base transition-colors">Our Programs</Link>
              <Link to="/impact" className="block text-gray-300 hover:text-white text-base transition-colors">Our Impact</Link>
              <Link to="/blog" className="block text-gray-300 hover:text-white text-base transition-colors">Blog & Resources</Link>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold text-[#D2691E] block mb-4">Get Involved</span>
            <div className="space-y-3">
              <Link to="/get-involved" className="block text-gray-300 hover:text-white text-base transition-colors">Volunteer</Link>
              <Link to="/get-involved" className="block text-gray-300 hover:text-white text-base transition-colors">Donate</Link>
              <Link to="/for-seniors" className="block text-gray-300 hover:text-white text-base transition-colors">For Senior Citizens</Link>
              <Link to="/contact" className="block text-gray-300 hover:text-white text-base transition-colors">Contact Us</Link>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold text-[#D2691E] block mb-4">Contact Information</span>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D2691E] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-base">+91 799 426 5009</p>
                  <p className="text-gray-400 text-sm">Mon-Sat, 9 AM - 6 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#D2691E] mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-base">info@lifefulness.org.in</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D2691E] mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-base">Bengaluru, Karnataka, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-base text-center md:text-left">
              © 2025 Lifefulness Foundation. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="text-gray-400 hover:text-white text-base transition-colors">Privacy Policy</Link>
              <Link to="#" className="text-gray-400 hover:text-white text-base transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;