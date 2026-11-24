import React from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  User,
  UtensilsCrossed,
  Clock,
  Trash2,
  CheckCircle2,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import './Orders.css';

export const Orders = () => {
  const { orders, removeOrder, clearOrders } = useCart();

  return (
    <div className="orders-page">
      {/* Page Header */}
      <section className="orders-header">
        <div className="restaurant-container flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="caption-type text-[#FBBF24] font-semibold mb-2">
              biryanitrans Table Orders · Customer &amp; Table Registry
            </div>
            <h1 className="heading-h1 text-[#FFF7ED] mb-3">
              Placed Table Orders
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#FFF7ED]/85">
              View all orders placed from the cart, including each customer’s name, randomly assigned table number (Table #1 – #10), and selected dishes.
            </p>
          </div>

          {orders.length > 0 && (
            <button
              type="button"
              onClick={clearOrders}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[13px] font-semibold transition-colors cursor-pointer self-start md:self-auto"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All Orders</span>
            </button>
          )}
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="restaurant-container">
          {orders.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-12 text-center max-w-lg mx-auto my-6">
              <div className="w-14 h-14 rounded-full bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mx-auto mb-4">
                <ClipboardList className="w-6 h-6 text-[#F97316]" />
              </div>
              <h2 className="heading-h3 text-[#292524] mb-2">
                No Orders Placed Yet
              </h2>
              <p className="text-secondary-copy mb-6">
                When you place an order from the Cart, the customer’s name and assigned table number (1–10) will automatically be saved and displayed here.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button to="/menu" variant="primary" size="lg">
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Explore Menu</span>
                </Button>
                <Button to="/cart" variant="outline" size="lg">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Go to Cart</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] overflow-hidden shadow-xs">
                <div className="px-6 py-4 bg-[#292524] text-[#FFF7ED] flex items-center justify-between">
                  <h2 className="text-[16px] font-bold flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-[#FBBF24]" />
                    <span>Saved Customer &amp; Table Assignments ({orders.length})</span>
                  </h2>
                  <span className="text-[12px] text-[#FBBF24] font-semibold">
                    Auto-saved from Cart
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#FFF7ED] border-b border-[#FED7AA] text-[13px] text-[#292524]">
                        <th className="py-3.5 px-5 font-semibold">Order ID</th>
                        <th className="py-3.5 px-5 font-semibold">Customer Name</th>
                        <th className="py-3.5 px-5 font-semibold">Table Number</th>
                        <th className="py-3.5 px-5 font-semibold">Dishes Ordered</th>
                        <th className="py-3.5 px-5 font-semibold">Total Amount</th>
                        <th className="py-3.5 px-5 font-semibold">Placed At</th>
                        <th className="py-3.5 px-5 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#FED7AA] text-[14px]">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-[#FFF7ED]/60">
                          <td className="py-3.5 px-5 font-semibold text-[#57534E] whitespace-nowrap">
                            {order.id}
                          </td>
                          <td className="py-3.5 px-5 font-bold text-[#292524] whitespace-nowrap">
                            <span className="inline-flex items-center gap-2">
                              <User className="w-4 h-4 text-[#F97316]" />
                              <span>{order.customerName}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span className="inline-flex items-center px-3 py-1 rounded-[6px] bg-[#FFF7ED] border border-[#F97316] text-[#DC2626] font-bold tabular-price">
                              Table #{order.tableNumber}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-[#57534E]">
                            {order.dishes.map((d) => `${d.item.name} (×${d.quantity})`).join(', ')}
                          </td>
                          <td className="py-3.5 px-5 font-bold text-[#292524] tabular-price whitespace-nowrap">
                            ₹{order.subtotal}
                          </td>
                          <td className="py-3.5 px-5 text-[13px] text-[#57534E] whitespace-nowrap">
                            {order.placedAt}
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => removeOrder(order.id)}
                              className="text-[12px] font-semibold text-[#DC2626] hover:underline cursor-pointer"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-6 shadow-xs flex flex-col justify-between space-y-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#FED7AA]">
                        <div>
                          <div className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#16A34A] uppercase tracking-wider mb-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Confirmed Order · {order.id}</span>
                          </div>
                          <h3 className="heading-h3 text-[#292524] flex items-center gap-2">
                            <User className="w-5 h-5 text-[#F97316]" />
                            <span>{order.customerName}</span>
                          </h3>
                          <div className="flex items-center gap-1.5 text-[12.5px] text-[#57534E] mt-1">
                            <Clock className="w-3.5 h-3.5 text-[#F97316]" />
                            <span>{order.placedAt}</span>
                          </div>
                        </div>

                        <div className="px-4 py-2.5 rounded-[8px] bg-[#FFF7ED] border-2 border-[#F97316] text-center shrink-0">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
                            Table No.
                          </div>
                          <div className="text-[22px] font-extrabold text-[#292524] leading-tight tabular-price">
                            Table #{order.tableNumber}
                          </div>
                        </div>
                      </div>

                      <div className="py-4 space-y-2">
                        <div className="text-[12px] font-semibold text-[#57534E] uppercase tracking-wider">
                          Ordered Items ({order.totalItems})
                        </div>
                        {order.dishes.map((entry) => (
                          <div
                            key={entry.item.id}
                            className="flex items-center justify-between text-[13.5px] text-[#292524]"
                          >
                            <span>
                              {entry.item.isVeg ? '🟢' : '🔴'}{' '}
                              <Link
                                to={`/menu/${entry.item.id}`}
                                className="hover:text-[#F97316] font-medium transition-colors"
                              >
                                {entry.item.name}
                              </Link>{' '}
                              <strong className="text-[#F97316]">× {entry.quantity}</strong>
                            </span>
                            <span className="font-semibold tabular-price">
                              ₹{entry.item.price * entry.quantity}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#FED7AA] flex items-center justify-between">
                      <div>
                        <span className="text-[12px] text-[#57534E] block">
                          Total Amount (Tax Inclusive)
                        </span>
                        <span className="text-[18px] font-bold text-[#DC2626] tabular-price">
                          ₹{order.subtotal}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeOrder(order.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12px] font-semibold text-[#DC2626] hover:bg-[#FFF7ED] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Order</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Orders;
