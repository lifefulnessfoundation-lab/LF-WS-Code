import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navItems = [{
    path: '/',
    label: 'Home'
  }, {
    path: '/about',
    label: 'About Us'
  }, {
    path: '/programs',
    label: 'Our Programs'
  }, {
    path: '/get-involved',
    label: 'Get Involved'
  }, {
    path: '/for-seniors',
    label: 'For Seniors'
  }, /* { path: '/impact', label: 'Impact' },*/
  {
    path: '/blog',
    label: 'Blog'
  }, {
    path: '/contact',
    label: 'Contact'
  }];
  const isActive = path => location.pathname === path;
  return <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-40">
          <Link to="/" className="flex items-center gap-2 group">
            {/*<Heart className="w-8 h-8 text-[#8B4513] group-hover:scale-110 transition-transform" />*/}
           <img src="https://horizons-cdn.hostinger.com/13540037-dda6-45ad-99b8-d5d31824aef4/final-lf-logo-only-EtKrM.png" alt="Lifefulness Foundation Logo" className="
              w-24 h-24
              sm:w-28 sm:h-28
              md:w-32 md:h-32
              lg:w-36 lg:h-36
              object-contain
              group-hover:scale-105
              transition-transform
            " />
            <img src="https://horizons-cdn.hostinger.com/13540037-dda6-45ad-99b8-d5d31824aef4/lf-logo-company-name-z8Y3C.png" alt="Lifefulness Foundation Logo" className="
              w-48 h-20
              sm:w-52 sm:h-20
              md:w-56 md:h-24
              lg:w-60 lg:h-28
              object-contain
              mt-5 sm:mt-8 lg:mt-9
              group-hover:scale-105
              transition-transform
            " />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map(item => <Link key={item.path} to={item.path} className={`px-4 py-2 rounded-lg text-base font-medium transition-all ${isActive(item.path) ? 'bg-[#8B4513] text-white' : 'text-gray-700 hover:bg-[#8B4513]/10 hover:text-[#8B4513]'}`}>
                {item.label}
              </Link>)}
          {/* <Button className="ml-4 bg-[#8B4513] hover:bg-[#6B3410] text-white text-base px-6 py-6">
              Donate Now
              </Button> */}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors" aria-label="Toggle menu">
            {isOpen ? <X className="w-8 h-8 text-[#8B4513]" /> : <Menu className="w-8 h-8 text-[#8B4513]" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="lg:hidden border-t border-gray-200">
            <div className="px-4 py-4 space-y-2">
              {navItems.map(item => <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)} className={`block px-4 py-3 rounded-lg text-lg font-medium transition-all ${isActive(item.path) ? 'bg-[#8B4513] text-white' : 'text-gray-700 hover:bg-[#8B4513]/10'}`}>
                  {item.label}
                </Link>)}
              <Button className="w-full bg-[#8B4513] hover:bg-[#6B3410] text-white text-lg py-6 mt-4">
                Donate Now
              </Button>
            </div>
          </motion.div>}
      </AnimatePresence>
    </nav>;
};
export default Navbar;