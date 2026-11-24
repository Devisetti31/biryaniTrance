import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';
import './Footer.css';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="restaurant-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFF7ED]/15">
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[#FFF7ED] hover:text-[#FBBF24] transition-colors"
            >
              <span className="w-9 h-9 rounded-[8px] bg-[#F97316] flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#FBBF24] fill-[#FBBF24]" />
              </span>
              <span className="text-[20px] font-bold tracking-tight">
                biryanitrans
              </span>
            </Link>

            <p className="footer-type text-[#FFF7ED]/80 max-w-sm">
              Authentic North Indian, South Indian &amp; Multi-Cuisine restaurant famous for 14 varieties of Veg &amp; Non-Veg Handi Dum Biryanis, charcoal tandoori kebabs, and rich curries.
            </p>

            <div className="pt-2 flex items-center gap-3">
              {[
                { name: 'Instagram', href: '#instagram' },
                { name: 'Facebook', href: '#facebook' },
                { name: 'Book Table', href: '/reservations' },
              ].map((social) =>
                social.href.startsWith('/') ? (
                  <Link
                    key={social.name}
                    to={social.href}
                    className="px-3 py-1.5 rounded-[6px] bg-[#F97316] hover:bg-[#DC2626] text-white text-[12px] font-semibold transition-colors"
                  >
                    {social.name}
                  </Link>
                ) : (
                  <a
                    key={social.name}
                    href={social.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTop();
                    }}
                    className="px-3 py-1.5 rounded-[6px] bg-[#FFF7ED]/10 hover:bg-[#F97316] text-[#FFF7ED] text-[12px] font-medium transition-colors"
                  >
                    {social.name}
                  </a>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[15px] font-semibold text-[#FBBF24] tracking-wide">
              Explore
            </h3>
            <ul className="space-y-2 footer-type">
              {[
                { label: 'Home', to: '/' },
                { label: 'Our Story', to: '/about' },
                { label: 'Full Menu', to: '/menu' },
                { label: 'Placed Orders', to: '/orders' },
                { label: 'Biryani Specials', to: '/menu?category=Biryani' },
                { label: 'Book a Table', to: '/reservations' },
                { label: 'Guest Reviews', to: '/reviews' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#FFF7ED]/80 hover:text-[#FBBF24] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[15px] font-semibold text-[#FBBF24] tracking-wide">
              Menu Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 footer-type">
              {MENU_CATEGORIES.filter((c) => c !== 'All Items').map((category) => (
                <li key={category}>
                  <Link
                    to={`/menu?category=${encodeURIComponent(category)}`}
                    className="text-[#FFF7ED]/80 hover:text-[#FBBF24] transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[15px] font-semibold text-[#FBBF24] tracking-wide">
              Visit &amp; Hours (Sample Info)
            </h3>
            <ul className="space-y-2.5 footer-type text-[#FFF7ED]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                <span>
                  [Sample Address Placeholder: Suite 100, Culinary District — Replace with restaurant address]
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>[Sample Phone Placeholder: +91 00000 00000]</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>[Sample Email: orders@biryanitrans.example.com]</span>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-[#FBBF24] shrink-0 mt-1" />
                <div>
                  <div className="font-medium text-[#FFF7ED]">Mon – Thu: 11:00 AM – 10:30 PM</div>
                  <div>Fri – Sun: 11:00 AM – 11:30 PM</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 footer-type text-[#FFF7ED]/70">
          <p>
            © {new Date().getFullYear()} biryanitrans Restaurant. All menu prices are inclusive of taxes.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12px] font-semibold transition-colors cursor-pointer shrink-0"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
