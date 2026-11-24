import React from 'react';
import { Star } from 'lucide-react';
import './ReviewCard.css';

export const ReviewCard = ({ review }) => {
  return (
    <article className="review-card shadow-xs">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1" aria-label={`Rated ${review.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${
                  index < review.rating
                    ? 'fill-[#FBBF24] text-[#FBBF24]'
                    : 'text-[#FED7AA]'
                }`}
              />
            ))}
            <span className="ml-1.5 text-[13px] font-semibold text-[#292524] tabular-price">
              {review.rating.toFixed(1)}
            </span>
          </div>
          <span className="text-[12px] text-[#78716C]">{review.date}</span>
        </div>

        <h4 className="heading-h4 text-[#292524] mb-2">{review.title}</h4>

        <p className="text-secondary-copy mb-4">“{review.reviewText}”</p>
      </div>

      <div className="pt-4 border-t border-[#FED7AA]">
        <div className="text-[12px] text-[#F97316] font-semibold mb-3">
          <span>Ordered: {review.dishOrdered}</span>
          <span aria-hidden="true"> · </span>
          <span className="text-[#57534E] font-medium">{review.diningType}</span>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center text-[13px] font-bold text-[#F97316] shrink-0"
            aria-hidden="true"
          >
            {review.initials}
          </div>
          <div>
            <div className="text-[14px] font-semibold text-[#292524]">
              {review.customerName}
            </div>
            <div className="text-[12px] text-[#57534E]">{review.roleOrContext}</div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ReviewCard;
