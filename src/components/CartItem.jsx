import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CulinaryImage } from './CulinaryImage';
import './CartItem.css';

export const CartItem = ({ entry }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { item, quantity } = entry;
  const lineTotal = item.price * quantity;

  return (
    <div className="cart-item-card shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <Link
          to={`/menu/${item.id}`}
          className="w-20 h-20 sm:w-24 sm:h-20 rounded-[8px] overflow-hidden shrink-0 border border-[#FED7AA]"
        >
          <CulinaryImage
            src={item.image}
            alt={item.name}
            imagePosition={item.imagePosition}
            imageScale={item.imageScale}
            className="w-full h-full"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[12px] text-[#57534E] mb-0.5">
            {item.isVeg ? (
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
            <span className="text-[#F97316] font-semibold">{item.category}</span>
          </div>

          <Link
            to={`/menu/${item.id}`}
            className="text-[16px] font-semibold text-[#292524] hover:text-[#F97316] transition-colors line-clamp-1"
          >
            {item.name}
          </Link>

          <div className="text-[13px] text-[#57534E] mt-1 tabular-price">
            ₹{item.price} each
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#FED7AA]">
        <div className="inline-flex items-center border border-[#FED7AA] rounded-[8px] bg-[#FFF7ED]">
          <button
            type="button"
            onClick={() => updateQuantity(item.id, quantity - 1)}
            className="w-9 h-9 flex items-center justify-center text-[#292524] hover:bg-[#FFEDD5] rounded-l-[8px] transition-colors cursor-pointer"
            aria-label={`Decrease quantity of ${item.name}`}
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span
            className="w-10 text-center text-[14px] font-semibold text-[#292524] tabular-price"
            aria-live="polite"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(item.id, quantity + 1)}
            className="w-9 h-9 flex items-center justify-center text-[#292524] hover:bg-[#FFEDD5] rounded-r-[8px] transition-colors cursor-pointer"
            aria-label={`Increase quantity of ${item.name}`}
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="text-right min-w-[76px]">
          <div className="text-[15px] font-bold text-[#292524] tabular-price">
            ₹{lineTotal}
          </div>
        </div>

        <button
          type="button"
          onClick={() => removeFromCart(item.id)}
          className="p-2 text-[#57534E] hover:text-[#DC2626] hover:bg-[#FFF7ED] rounded-[6px] transition-colors cursor-pointer"
          aria-label={`Remove ${item.name} from cart`}
          title="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
