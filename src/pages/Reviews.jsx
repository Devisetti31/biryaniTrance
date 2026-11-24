import React, { useState } from 'react';
import { Star, Info, Calendar, Utensils } from 'lucide-react';
import { reviewsData, ratingSummary } from '../data/reviewsData';
import { ReviewCard } from '../components/ReviewCard';
import { Button } from '../components/Button';
import './Reviews.css';

const DINING_FILTERS = [
  'All Occasions',
  'Dinner Reservation',
  'Anniversary Tasting',
  'Family Gathering',
  'Weekend Lunch',
];

export const Reviews = () => {
  const [selectedOccasion, setSelectedOccasion] = useState('All Occasions');

  const filteredReviews =
    selectedOccasion === 'All Occasions'
      ? reviewsData
      : reviewsData.filter((r) => r.diningType === selectedOccasion);

  return (
    <div className="reviews-page">
      {/* Page Header */}
      <section className="reviews-header">
        <div className="restaurant-container">
          <div className="max-w-2xl">
            <div className="caption-type text-[#FBBF24] font-semibold mb-2">
              Guest Testimonials · Demonstration Content
            </div>
            <h1 className="heading-h1 text-[#FFF7ED] mb-3">
              Guest Reviews &amp; Food Stories
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#FFF7ED]/85">
              See what guests love about our sizzling Awadhi Dum Biryani, crispy wok favorites, and upbeat dining room energy.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="restaurant-container">
          <div className="mb-8 p-4 rounded-[8px] bg-[#FFFFFF] border border-[#FED7AA] flex items-center gap-3 text-[13.5px] text-[#292524]">
            <Info className="w-5 h-5 text-[#F97316] shrink-0" />
            <span>
              <strong>Sample Testimonials:</strong> The reviews and ratings displayed below are curated demonstration content illustrating the guest feedback experience.
            </span>
          </div>

          <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-6 md:p-8 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-center lg:text-left lg:border-r border-[#FED7AA] lg:pr-8">
              <div className="text-[13px] font-semibold text-[#F97316] mb-1">
                Overall Guest Rating
              </div>
              <div className="flex items-baseline justify-center lg:justify-start gap-3">
                <span className="text-[44px] font-bold text-[#292524] leading-none tabular-price">
                  {ratingSummary.overallRating.toFixed(1)}
                </span>
                <span className="text-[15px] text-[#57534E]">out of 5.0</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-1 my-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#FBBF24] text-[#FBBF24]" />
                ))}
              </div>

              <p className="text-[13px] text-[#57534E]">
                Based on <strong className="text-[#292524] tabular-price">{ratingSummary.totalReviews}</strong> sample guest dining reviews
              </p>
            </div>

            <div className="lg:col-span-8 space-y-2.5">
              {ratingSummary.distribution.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-[13px]">
                  <span className="w-14 font-semibold text-[#292524] shrink-0 tabular-price">
                    {row.stars} Stars
                  </span>
                  <div className="flex-1 h-2.5 rounded-full bg-[#FFF7ED] border border-[#FED7AA] overflow-hidden">
                    <div className="h-full bg-[#FBBF24] rounded-full w-4/5" />
                  </div>
                  <span className="w-12 text-right text-[#57534E] tabular-price">
                    {row.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Filter reviews by occasion"
            >
              {DINING_FILTERS.map((occasion) => {
                const active = selectedOccasion === occasion;
                return (
                  <button
                    key={occasion}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedOccasion(occasion)}
                    className={`reviews-filter-btn ${active ? 'active' : ''}`}
                  >
                    {occasion}
                  </button>
                );
              })}
            </div>

            <div className="text-[13px] text-[#57534E]">
              Showing <strong className="text-[#292524] tabular-price">{filteredReviews.length}</strong> testimonials
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FFEDD5]/50 border-t border-[#FED7AA]">
        <div className="restaurant-container text-center max-w-2xl">
          <h2 className="heading-h3 text-[#292524] mb-3">
            Join Us for Your Next Feast
          </h2>
          <p className="text-secondary-copy mb-6">
            Explore our sizzling menu or lock in your table reservation online in seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/reservations" variant="primary" size="lg">
              <Calendar className="w-4 h-4" />
              <span>Book a Table</span>
            </Button>
            <Button to="/menu" variant="outline" size="lg">
              <Utensils className="w-4 h-4" />
              <span>Explore Menu</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
