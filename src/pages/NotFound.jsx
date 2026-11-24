import React from 'react';
import { Compass, Home, UtensilsCrossed, Calendar } from 'lucide-react';
import { Button } from '../components/Button';
import './NotFound.css';

export const NotFound = () => {
  return (
    <div className="notfound-page">
      <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-8 md:p-12 max-w-lg w-full text-center">
        <div className="w-16 h-16 rounded-full bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mx-auto mb-5">
          <Compass className="w-8 h-8 text-[#F97316]" />
        </div>

        <div className="caption-type text-[#F97316] font-semibold mb-1">
          Error 404 · Table Not Found
        </div>

        <h1 className="heading-h2 text-[#292524] mb-3">
          This Page Isn’t on Today’s Menu
        </h1>

        <p className="text-secondary-copy mb-8">
          The page you are looking for may have moved or does not exist. Let us guide you back to our main dining room or sizzling menu.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button to="/" variant="primary" size="lg">
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Button>
          <Button to="/menu" variant="secondary" size="lg">
            <UtensilsCrossed className="w-4 h-4" />
            <span>Explore Menu</span>
          </Button>
          <Button to="/reservations" variant="outline" size="lg">
            <Calendar className="w-4 h-4" />
            <span>Book a Table</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
