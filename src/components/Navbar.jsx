import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Flame, CheckCircle2, ClipboardList } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

// Home page section items for Scroll-Spy navigation
const SCROLL_SECTIONS = [
  { id: 'home', label: 'Home', fallbackRoute: '/' },
  { id: 'menu', label: 'Menu', fallbackRoute: '/menu' },
 
  { id: 'reviews', label: 'Reviews', fallbackRoute: '/reviews' },
  { id: 'reservations', label: 'Reservations', fallbackRoute: '/reservations' },
   { id: 'about', label: 'About', fallbackRoute: '/about' },
  { id: 'contact', label: 'Contact', fallbackRoute: '/contact' },
];

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { totalItems, orders, lastAddedMessage } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Smooth scroll helper with sticky navbar offset compensation
  const scrollToSectionElement = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarOffset = 84;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navbarOffset);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  }, []);

  // Scroll-Spy Logic: Observe Home page sections with IntersectionObserver
  useEffect(() => {
    // If not on the Home page ('/'), highlight based on current route path
    if (location.pathname !== '/') {
      const matched = SCROLL_SECTIONS.find(
        (sec) => sec.fallbackRoute !== '/' && location.pathname.startsWith(sec.fallbackRoute)
      );
      setActiveSection(matched ? matched.id : '');
      return undefined;
    }

    // Check if navigated to Home with a hash (e.g. /#menu)
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      setTimeout(() => {
        scrollToSectionElement(targetId);
      }, 60);
    }

    // Track intersection ratios of all observed sections on the Home page
    const visibleRatios = {};

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        const sectionId = entry.target.getAttribute('id');
        if (sectionId) {
          visibleRatios[sectionId] = entry.isIntersecting ? entry.intersectionRatio : 0;
        }
      });

      // Find the section currently most prominent in the active viewport window
      let bestSection = null;
      let highestRatio = 0;

      SCROLL_SECTIONS.forEach(({ id }) => {
        const ratio = visibleRatios[id] || 0;
        if (ratio > highestRatio) {
          highestRatio = ratio;
          bestSection = id;
        }
      });

      if (bestSection) {
        setActiveSection(bestSection);
      }
    };

    // IntersectionObserver tuned to detect which section occupies the middle-top viewport
    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    });

    SCROLL_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    // Fallback scroll listener to ensure accurate highlight at the very top or bottom of page
    const handleScrollFallback = () => {
      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      const viewportTrigger = window.scrollY + 180;
      let currentId = 'home';

      SCROLL_SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportTrigger) {
          currentId = id;
        }
      });

      setActiveSection(currentId);
    };

    window.addEventListener('scroll', handleScrollFallback, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollFallback);
    };
  }, [location.pathname, location.hash, scrollToSectionElement]);

  // Handle clicking a Navbar section option
  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname === '/') {
      scrollToSectionElement(sectionId);
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <>
      {/* Sticky Main Header with Scroll-Spy Links */}
      <header className="navbar-header">
        <div className="navbar-container">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={(e) => handleSectionClick(e, 'home')}
            className="navbar-brand"
          >
            <span className="navbar-brand-icon">
              <Flame className="w-5 h-5 text-[#FBBF24] fill-[#FBBF24]" />
            </span>
            <span>biryanitrans</span>
          </Link>

          {/* Desktop Scroll-Spy Navigation Links */}
          <nav className="navbar-links" aria-label="Primary Navigation">
            {SCROLL_SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`/#${section.id}`}
                  onClick={(e) => handleSectionClick(e, section.id)}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  {section.label}
                </a>
              );
            })}
            <Link
              to="/orders"
              className={`nav-link ${location.pathname === '/orders' ? 'active' : ''}`}
            >
              Orders ({orders.length})
            </Link>
          </nav>

          {/* Primary Actions: Cart & Full Menu CTA */}
          <div className="navbar-actions">
            <Link
              to="/cart"
              className="navbar-cart-btn"
              aria-label={`Shopping cart with ${totalItems} items`}
            >
              <ShoppingBag className="w-4 h-4 text-[#F97316]" />
              <span>Cart</span>
              <span className="navbar-cart-badge">{totalItems}</span>
            </Link>

            <Link to="/menu" className="navbar-cta-btn">
              Full Menu
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="navbar-mobile-toggle"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="navbar-mobile-drawer">
            <nav className="navbar-mobile-nav" aria-label="Mobile Navigation">
              {SCROLL_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <a
                    key={section.id}
                    href={`/#${section.id}`}
                    onClick={(e) => handleSectionClick(e, section.id)}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {section.label}
                  </a>
                );
              })}
              <Link
                to="/orders"
                className={`nav-link ${location.pathname === '/orders' ? 'active' : ''}`}
              >
                <ClipboardList className="w-4 h-4 mr-1.5" />
                Orders ({orders.length})
              </Link>

              <div className="navbar-mobile-actions">
                <Link to="/reservations" className="navbar-mobile-btn-outline">
                  Book a Table
                </Link>
                <Link to="/menu" className="navbar-mobile-btn-primary">
                  Full Menu
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Non-intrusive Add-to-Cart Toast Notification */}
      {lastAddedMessage && (
        <div role="status" aria-live="polite" className="navbar-toast">
          <CheckCircle2 className="w-4 h-4 text-[#FBBF24] shrink-0" />
          <span className="navbar-toast-text">{lastAddedMessage}</span>
          <Link to="/cart" className="navbar-toast-link">
            View Cart
          </Link>
        </div>
      )}
    </>
  );
};

export default Navbar;
