import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  Minus,
  Plus,
  Clock,
  Sparkles,
  Check,
} from 'lucide-react';
import { menuData } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { FoodCard } from '../components/FoodCard';
import { Button } from '../components/Button';
import { CulinaryImage } from '../components/CulinaryImage';
import './FoodDetails.css';

export const FoodDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const dish = menuData.find((item) => item.id === id);

  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!dish) {
    return (
      <div className="py-20 restaurant-container text-center">
        <h1 className="heading-h2 text-[#292524] mb-3">Dish Not Found</h1>
        <p className="text-secondary-copy mb-6">
          The menu item you are looking for is not available or may have moved.
        </p>
        <Button to="/menu" variant="primary">
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Full Menu</span>
        </Button>
      </div>
    );
  }

  const relatedDishes = menuData
    .filter((item) => item.id !== dish.id && (item.category === dish.category || item.isPopular))
    .slice(0, 3);

  const handleAdd = () => {
    addToCart(dish, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const spiceText =
    dish.spiceCount === 1
      ? '🌶️ Mild'
      : dish.spiceCount === 2
      ? '🌶️🌶️ Medium'
      : '🌶️🌶️🌶️ Hot';

  return (
    <div className="food-details-page">
      <div className="restaurant-container">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#DC2626] hover:text-[#F97316] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Menu</span>
          </Link>

          <div className="text-[13px] text-[#57534E]">
            <Link to="/menu" className="hover:underline">
              Menu
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              to={`/menu?category=${encodeURIComponent(dish.category)}`}
              className="hover:underline text-[#F97316] font-semibold"
            >
              {dish.category}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-[#292524] font-medium">{dish.name}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <CulinaryImage
                src={dish.image}
                alt={dish.name}
                priority
                width={800}
                height={600}
                sizes="(max-width: 1023px) calc(100vw - 40px), 580px"
                className="w-full h-full"
              />
            </div>
            <div className="p-4 bg-[#FFF7ED] border-t border-[#FED7AA] flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#57534E]">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#F97316]" />
                <span>Prep Time: <strong className="text-[#292524]">{dish.prepTime}</strong></span>
              </div>
              <div>
                <span>Energy: <strong className="text-[#292524] tabular-price">{dish.calories}</strong></span>
              </div>
              <div>
                <span>Spice Level: <strong className="text-[#292524]">{spiceText}</strong></span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-6 md:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-[13px] mb-2 flex-wrap">
                {dish.isVeg ? (
                  <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                    <span>🟢</span>
                    <span>Vegetarian (V)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#DC2626] font-semibold">
                    <span>🔴</span>
                    <span>Non-Vegetarian (NV)</span>
                  </span>
                )}
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#F97316]">{dish.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#57534E]">
                  {dish.dietaryTags.map((t) => `(${t})`).join(' ')}
                </span>
              </div>

              <h1 className="heading-h2 text-[#292524] mb-3">{dish.name}</h1>

              <div className="flex items-baseline gap-2">
                <span className="text-[28px] font-bold text-[#DC2626] tabular-price">
                  ₹{dish.price}
                </span>
                <span className="text-[12px] text-[#78716C]">
                  (Inclusive of all taxes)
                </span>
              </div>
            </div>

            <p className="text-body-primary text-[#57534E]">{dish.longDescription}</p>

            <div className="pt-4 pb-6 border-y border-[#FED7AA] flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center border border-[#FED7AA] rounded-[8px] bg-[#FFF7ED]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center text-[#292524] hover:bg-[#FFEDD5] rounded-l-[8px] transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-[15px] font-bold text-[#292524] tabular-price">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-11 flex items-center justify-center text-[#292524] hover:bg-[#FFEDD5] rounded-r-[8px] transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-w-[200px] py-3 px-6 rounded-[8px] bg-[#DC2626] hover:bg-[#B91C1C] text-white btn-type flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4 text-[#FBBF24]" />
                    <span>Added to Cart — ₹{dish.price * quantity}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      Add to Cart · ₹{dish.price * quantity}
                    </span>
                  </>
                )}
              </button>
            </div>

            <div>
              <h2 className="heading-h5 text-[#292524] mb-2.5">Key Ingredients</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dish.ingredients.map((ingredient) => (
                  <div
                    key={ingredient}
                    className="flex items-center gap-2 text-[13.5px] text-[#57534E]"
                  >
                    <span className="text-[#F97316] font-bold">·</span>
                    <span>{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA]">
                <h3 className="text-[13px] font-semibold text-[#292524] mb-1.5">
                  Dietary Information
                </h3>
                <p className="text-[13px] text-[#57534E]">
                  {dish.dietaryInfo.join(' · ')}
                </p>
              </div>

              <div className="p-4 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA]">
                <h3 className="text-[13px] font-semibold text-[#292524] mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>Chef’s Pairing Note</span>
                </h3>
                <p className="text-[13px] text-[#57534E]">{dish.pairingSuggestion}</p>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16 pt-12 border-t border-[#FED7AA]">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <div className="caption-type text-[#F97316] font-semibold mb-1">
                Complementary Courses
              </div>
              <h2 className="heading-h3 text-[#292524]">You May Also Enjoy</h2>
            </div>
            <Link
              to="/menu"
              className="text-[14px] font-semibold text-[#DC2626] hover:text-[#F97316]"
            >
              View Full Menu →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {relatedDishes.map((related) => (
              <FoodCard key={related.id} dish={related} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default FoodDetails;
