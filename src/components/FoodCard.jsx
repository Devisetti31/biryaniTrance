import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CulinaryImage } from './CulinaryImage';
import './FoodCard.css';

export const FoodCard = ({ dish }) => {
  const { addToCart } = useCart();

  const spiceText =
    dish.spiceCount === 1
      ? '🌶️ Mild'
      : dish.spiceCount === 2
      ? '🌶️🌶️ Medium'
      : '🌶️🌶️🌶️ Hot';

  return (
    <article className="food-card shadow-xs group">
      <Link
        to={`/menu/${dish.id}`}
        className="block relative aspect-[4/3] w-full overflow-hidden bg-[#FFEDD5]"
        aria-label={`View details for ${dish.name}`}
      >
        <span className="food-card-category-tag">{dish.category}</span>
        {dish.badge && (
          <span className="food-card-special-tag">{dish.badge}</span>
        )}
        <CulinaryImage
          src={dish.image}
          alt={dish.name}
          fallbackLabel={dish.name}
          width={800}
          height={600}
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 48px), 384px"
          className="w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[12px] text-[#57534E] mb-1.5">
            <div className="flex items-center gap-1.5 flex-wrap">
              {dish.isVeg ? (
                <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                  <span aria-hidden="true">🟢</span>
                  <span>Veg</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[#DC2626] font-semibold">
                  <span aria-hidden="true">🔴</span>
                  <span>Non-Veg</span>
                </span>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#F97316]">
                {dish.category}
              </span>
              {dish.biryaniStyle && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#292524]">
                    {dish.biryaniStyle.split('·')[0].trim()}
                  </span>
                </>
              )}
            </div>
            <span className="text-[11.5px] font-medium text-[#57534E] shrink-0">
              {spiceText}
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-3 mt-1">
            <h3 className="text-[18.5px] font-semibold leading-[1.35] text-[#292524] group-hover:text-[#F97316] transition-colors">
              <Link to={`/menu/${dish.id}`}>{dish.name}</Link>
            </h3>
          </div>

          <p className="mt-2 text-[14px] leading-[1.6] text-[#57534E] line-clamp-2">
            {dish.description}
          </p>

          <div className="mt-2 text-[11.5px] text-[#78716C] font-medium">
            {dish.dietaryTags.map((tag) => `(${tag})`).join(' · ')}
            <span aria-hidden="true"> · </span>
            <span>{dish.prepTime}</span>
          </div>
        </div>

        <div className="pt-3.5 border-t border-[#FED7AA] flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] text-[#78716C] font-medium">
              Incl. of taxes
            </span>
            <span className="text-[17px] font-bold text-[#292524] tabular-price">
              ₹{dish.price}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/menu/${dish.id}`}
              className="px-3 py-2 rounded-[6px] text-[13px] font-semibold text-[#292524] bg-[#FFF7ED] border border-[#FED7AA] hover:bg-[#FFEDD5] transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#F97316]" />
            </Link>
            <button
              type="button"
              onClick={() => addToCart(dish, 1)}
              className="px-3.5 py-2 rounded-[6px] text-[13px] font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
              aria-label={`Add ${dish.name} to cart`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default FoodCard;
