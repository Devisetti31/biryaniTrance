import React, { useState } from 'react';
import {
  ShoppingBag,
  ArrowLeft,
  Trash2,
  Info,
  CheckCircle2,
  UtensilsCrossed,
  Sparkles,
  User,
  ClipboardList,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartItem } from '../components/CartItem';
import { Button } from '../components/Button';
import './Cart.css';

export const Cart = () => {
  const {
    items,
    clearCart,
    placeOrder,
    totalItems,
    subtotal,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [nameError, setNameError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  const handleBookTableOrder = (e) => {
    e.preventDefault();
    const trimmed = customerName.trim();
    if (!trimmed) {
      setNameError('Please enter the customer name before placing your table order.');
      return;
    }
    setNameError('');
    const confirmedOrder = placeOrder(trimmed);
    setPlacedOrder(confirmedOrder);
    setCustomerName('');
  };

  return (
    <div className="cart-page">
      {/* Page Header */}
      <section className="cart-header">
        <div className="restaurant-container flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="caption-type text-[#FBBF24] font-semibold mb-2">
              biryanitrans Order Summary · Instant Table &amp; Order Confirmation
            </div>
            <h1 className="heading-h1 text-[#FFF7ED] mb-3">
              Your Selected Dishes
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#FFF7ED]/85">
              Enter your name, review your selected items, and click Book Table to place your order, get a random table number (1–10), and save it to the Orders page.
            </p>
          </div>

          <Button to="/orders" variant="secondary" size="md">
            <ClipboardList className="w-4 h-4" />
            <span>View Orders Page</span>
          </Button>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="restaurant-container">
          {/* Order Placed Success Banner */}
          {placedOrder && (
            <div
              role="status"
              aria-live="polite"
              className="mb-8 p-6 md:p-8 rounded-[12px] bg-[#FFFFFF] border-2 border-[#16A34A] shadow-sm max-w-2xl mx-auto"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#FED7AA]">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-[#16A34A]/15 text-[#16A34A] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#16A34A]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Order Confirmed · Saved to Orders Page
                    </span>
                    <h2 className="heading-h3 text-[#292524] mt-0.5">
                      Successfully placed your order
                    </h2>
                    <p className="text-[14px] text-[#57534E] mt-1">
                      Customer: <strong className="text-[#292524]">{placedOrder.customerName}</strong> · Your cart has been cleared and your order is saved in the Orders page.
                    </p>
                  </div>
                </div>

                {/* Random Table Number Badge (1 to 10) */}
                <div className="px-5 py-3.5 rounded-[10px] bg-[#FFF7ED] border-2 border-[#F97316] text-center shrink-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                    Assigned Table
                  </div>
                  <div className="text-[28px] font-extrabold text-[#292524] leading-tight tabular-price">
                    Table #{placedOrder.tableNumber}
                  </div>
                </div>
              </div>

              {placedOrder.dishes.length > 0 && (
                <div className="py-4 border-b border-[#FED7AA] space-y-2">
                  <div className="text-[12.5px] font-semibold text-[#57534E] uppercase tracking-wider">
                    Placed Order Summary ({placedOrder.totalItems}{' '}
                    {placedOrder.totalItems === 1 ? 'item' : 'items'})
                  </div>
                  <div className="space-y-1.5">
                    {placedOrder.dishes.map((entry) => (
                      <div
                        key={entry.item.id}
                        className="flex items-center justify-between text-[13.5px] text-[#292524]"
                      >
                        <span>
                          {entry.item.isVeg ? '🟢' : '🔴'} {entry.item.name}{' '}
                          <strong className="text-[#F97316]">× {entry.quantity}</strong>
                        </span>
                        <span className="font-semibold tabular-price">
                          ₹{entry.item.price * entry.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 flex items-center justify-between text-[15px] font-bold text-[#292524]">
                    <span>Total Paid / Due at Table #{placedOrder.tableNumber}</span>
                    <span className="text-[#DC2626] tabular-price">
                      ₹{placedOrder.subtotal}
                    </span>
                  </div>
                </div>
              )}

              <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Button to="/orders" variant="primary" size="md">
                    <ClipboardList className="w-4 h-4" />
                    <span>View Saved Orders</span>
                  </Button>
                  <Button to="/menu" variant="outline" size="md">
                    <UtensilsCrossed className="w-4 h-4" />
                    <span>Explore More Dishes</span>
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={() => setPlacedOrder(null)}
                  className="text-[13px] font-semibold text-[#57534E] hover:text-[#292524] underline cursor-pointer"
                >
                  Dismiss message
                </button>
              </div>
            </div>
          )}

          {/* Demo Notice */}
          <div className="mb-8 p-4 rounded-[8px] bg-[#FFFFFF] border border-[#FED7AA] flex items-start gap-3">
            <Info className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
            <div className="text-[13.5px] text-[#292524]">
              <strong>Table Order &amp; Cart Experience:</strong> Enter your name and click <strong>Book Table</strong> to place your order. Your customer name and randomly assigned table number (1–10) are automatically saved to the <strong>Orders</strong> page.
            </div>
          </div>

          {items.length === 0 ? (
            /* Empty Cart State */
            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-12 text-center max-w-lg mx-auto my-6">
              <div className="w-14 h-14 rounded-full bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-6 h-6 text-[#F97316]" />
              </div>
              <h2 className="heading-h3 text-[#292524] mb-2">
                Your Cart Is Currently Empty
              </h2>
              <p className="text-secondary-copy mb-6">
                {placedOrder
                  ? `Order for ${placedOrder.customerName} at Table #${placedOrder.tableNumber} has been saved to the Orders page!`
                  : 'You haven’t added any dishes yet. Explore our biryanitrans menu—from Hyderabadi Kachchi Gosht Dum Biryani to Zafrani Paneer Tikka Biryani—to build your feast.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button to="/menu" variant="primary" size="lg">
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Explore Full Menu</span>
                </Button>
                <Button to="/orders" variant="outline" size="lg">
                  <ClipboardList className="w-4 h-4" />
                  <span>View Orders Page</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Cart Items List (8 cols) */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center justify-between pb-2">
                  <h2 className="heading-h4 text-[#292524]">
                    Selected Courses ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                    }}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#DC2626] hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear Cart</span>
                  </button>
                </div>

                {items.map((entry) => (
                  <CartItem key={entry.item.id} entry={entry} />
                ))}

                <div className="pt-4">
                  <Button to="/menu" variant="secondary">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Continue Shopping</span>
                  </Button>
                </div>
              </div>

              {/* Right: Summary & Book Table Module (4 cols) */}
              <form
                onSubmit={handleBookTableOrder}
                className="lg:col-span-4 bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-6 md:p-7 space-y-5"
              >
                <h2 className="heading-h3 text-[#292524]">Order Summary</h2>

                {/* Customer Name Input */}
                <div>
                  <label
                    htmlFor="cart-customer-name"
                    className="block form-label-type text-[#292524] mb-1.5"
                  >
                    Customer Name <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#F97316] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="cart-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (nameError) setNameError('');
                      }}
                      placeholder="Enter customer full name"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] text-[#292524] placeholder-[#78716C] form-input-type"
                    />
                  </div>
                  {nameError && (
                    <p className="mt-1.5 text-[12px] font-medium text-[#DC2626]">
                      {nameError}
                    </p>
                  )}
                </div>

                <div className="space-y-3 text-[14px] border-y border-[#FED7AA] py-4">
                  <div className="flex items-center justify-between text-[#57534E]">
                    <span>Items Total ({totalItems})</span>
                    <span className="font-semibold text-[#292524] tabular-price">
                      ₹{subtotal}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#57534E]">
                    <span>GST &amp; Hospitality Taxes</span>
                    <span className="font-semibold text-[#16A34A]">
                      Included in Price
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#57534E]">
                    <span>Handi Packaging / Table Service</span>
                    <span className="font-semibold text-[#16A34A]">Complimentary</span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[16px] font-bold text-[#292524] block">
                      Grand Total
                    </span>
                    <span className="text-[11.5px] text-[#78716C]">
                      Prices are inclusive of taxes
                    </span>
                  </div>
                  <span className="text-[24px] font-bold text-[#DC2626] tabular-price">
                    ₹{subtotal}
                  </span>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Book Table</span>
                </Button>

                <Button to="/orders" variant="outline" size="md" fullWidth>
                  <ClipboardList className="w-4 h-4" />
                  <span>View Saved Orders</span>
                </Button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cart;
