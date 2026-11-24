import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  X,
  SlidersHorizontal,
  UtensilsCrossed,
  LayoutGrid,
  BookOpen,
  Table as TableIcon,
  Sparkles,
  Flame,
  AlertTriangle,
  ShoppingBag,
  Soup,
  Salad,
  Utensils,
  Pizza,
  Sandwich,
  IceCreamCone,
  Coffee,
  ChefHat,
} from 'lucide-react';
import { menuData, MENU_CATEGORIES } from '../data/menuData';
import { FoodCard } from '../components/FoodCard';
import { useCart } from '../context/CartContext';
import './Menu.css';

const CATEGORY_ICONS = {
  'All Items': LayoutGrid,
  Starters: Flame,
  Soups: Soup,
  Salads: Salad,
  'Indian Main Course': ChefHat,
  Biryani: Sparkles,
  Chinese: UtensilsCrossed,
  Continental: Utensils,
  Pizza: Pizza,
  Burgers: Sandwich,
  Desserts: IceCreamCone,
  Beverages: Coffee,
};

export const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState(
    initialCategoryParam && MENU_CATEGORIES.includes(initialCategoryParam)
      ? initialCategoryParam
      : 'All Items'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('cards');

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && MENU_CATEGORIES.includes(param)) {
      setSelectedCategory(param);
    } else if (!param) {
      setSelectedCategory('All Items');
    }
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All Items') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  // Count of items in each category
  const categoryCounts = useMemo(() => {
    const counts = { 'All Items': menuData.length };
    MENU_CATEGORIES.forEach((cat) => {
      if (cat !== 'All Items') {
        counts[cat] = menuData.filter((item) => item.category === cat).length;
      }
    });
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = menuData.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All Items' || item.category === selectedCategory;

      const matchesDiet =
        dietaryFilter === 'all' ||
        (dietaryFilter === 'veg' && item.isVeg) ||
        (dietaryFilter === 'non-veg' && !item.isVeg);

      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.biryaniStyle && item.biryaniStyle.toLowerCase().includes(query)) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(query));

      return matchesCategory && matchesDiet && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, dietaryFilter, sortBy]);

  const chefSpecials = useMemo(() => menuData.filter((item) => item.isChefSpecial), []);
  const todaysSpecials = useMemo(() => menuData.filter((item) => item.isTodaysSpecial), []);

  const vegItems = useMemo(() => filteredItems.filter((item) => item.isVeg), [filteredItems]);
  const nonVegItems = useMemo(() => filteredItems.filter((item) => !item.isVeg), [filteredItems]);

  const resetFilters = () => {
    handleCategoryChange('All Items');
    setSearchQuery('');
    setDietaryFilter('all');
    setSortBy('featured');
  };

  const renderSpiceIcons = (count) =>
    count === 1 ? '🌶️ Mild' : count === 2 ? '🌶️🌶️ Medium' : '🌶️🌶️🌶️ Hot';

  const renderPrintedRow = (dish) => (
    <div
      key={dish.id}
      className="py-3.5 border-b border-dashed border-[#FED7AA] flex items-start justify-between gap-4 group"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span>{dish.isVeg ? '🟢' : '🔴'}</span>
          <Link
            to={`/menu/${dish.id}`}
            className="text-[16px] font-bold text-[#292524] group-hover:text-[#F97316] transition-colors"
          >
            {dish.name}
          </Link>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#FFF7ED] border border-[#FED7AA] text-[#F97316]">
            {dish.category}
          </span>
          <span className="text-[12px] font-semibold text-[#F97316]">
            {dish.dietaryTags.map((t) => `(${t})`).join(' ')}
          </span>
          <span className="text-[12px] text-[#57534E]">
            {renderSpiceIcons(dish.spiceCount)}
          </span>
        </div>
        <p className="text-[13.5px] text-[#57534E] mt-0.5">{dish.description}</p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="text-[16px] font-bold text-[#292524] tabular-price">
          ₹{dish.price}
        </span>
        <button
          type="button"
          onClick={() => addToCart(dish, 1)}
          className="px-3 py-1.5 rounded-[6px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12px] font-semibold cursor-pointer inline-flex items-center gap-1"
        >
          <ShoppingBag className="w-3 h-3" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="menu-page">
      {/* Page Header */}
      <section className="menu-header">
        <div className="restaurant-container flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="caption-type text-[#FBBF24] font-semibold mb-2">
              biryanitrans Official Menu · 12 Curated Categories · 🟢 Veg &amp; 🔴 Non-Veg
            </div>
            <h1 className="heading-h1 text-[#FFF7ED] mb-3">
              biryanitrans — Complete Multi-Cuisine Menu
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#FFF7ED]/85">
              Browse by category card below: Starters, Soups, Salads, Indian Main Course, Biryani (14 Varieties), Chinese, Continental, Pizza, Burgers, Desserts &amp; Beverages.
            </p>
          </div>

          {/* View Mode Switcher */}
          <div className="menu-view-switcher self-start shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`menu-view-btn ${viewMode === 'cards' ? 'active' : ''}`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Visual Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('printed')}
              className={`menu-view-btn ${viewMode === 'printed' ? 'active' : ''}`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Printed Menu</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`menu-view-btn ${viewMode === 'table' ? 'active' : ''}`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>Table View</span>
            </button>
          </div>
        </div>
      </section>

      {/* Chef's Specials & Today's Special Highlight Strip */}
      <section className="py-8 bg-[#FFFFFF] border-b border-[#FED7AA]">
        <div className="restaurant-container grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-5 rounded-[10px] bg-[#FFF7ED] border border-[#FED7AA]">
            <div className="flex items-center gap-2 text-[#F97316] font-bold text-[13px] mb-3">
              <Sparkles className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
              <span>CHEF’S SPECIALS (USTAD’S SIGNATURE CREATIONS)</span>
            </div>
            <div className="space-y-2.5">
              {chefSpecials.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 text-[13.5px] pb-2 border-b border-[#FED7AA]/60 last:border-b-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <Link
                      to={`/menu/${item.id}`}
                      className="font-semibold text-[#292524] hover:text-[#F97316] transition-colors"
                    >
                      {item.isVeg ? '🟢' : '🔴'} {item.name}
                    </Link>
                    <span className="text-[12px] text-[#57534E] ml-2">
                      {renderSpiceIcons(item.spiceCount)}
                    </span>
                    <div className="text-[12px] text-[#57534E] truncate">
                      {item.description}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-[#DC2626] tabular-price">
                      ₹{item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(item, 1)}
                      className="px-2.5 py-1 rounded-[5px] bg-[#DC2626] text-white text-[11px] font-semibold cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-[10px] bg-[#FFF7ED] border border-[#FED7AA]">
            <div className="flex items-center gap-2 text-[#DC2626] font-bold text-[13px] mb-3">
              <Flame className="w-4 h-4 text-[#F97316]" />
              <span>TODAY’S SPECIALS (FRESH FROM THE HANDI &amp; TANDOOR)</span>
            </div>
            <div className="space-y-2.5">
              {todaysSpecials.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 text-[13.5px] pb-2 border-b border-[#FED7AA]/60 last:border-b-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <Link
                      to={`/menu/${item.id}`}
                      className="font-semibold text-[#292524] hover:text-[#F97316] transition-colors"
                    >
                      {item.isVeg ? '🟢' : '🔴'} {item.name}
                    </Link>
                    <span className="text-[12px] text-[#57534E] ml-2">
                      {renderSpiceIcons(item.spiceCount)}
                    </span>
                    <div className="text-[12px] text-[#57534E] truncate">
                      {item.description}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-bold text-[#DC2626] tabular-price">
                      ₹{item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(item, 1)}
                      className="px-2.5 py-1 rounded-[5px] bg-[#DC2626] text-white text-[11px] font-semibold cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Search & Category Cards Navigation */}
      <section className="py-7 bg-[#FFEDD5]/60 border-b border-[#FED7AA]">
        <div className="restaurant-container space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 relative">
              <label htmlFor="menu-search" className="sr-only">
                Search menu dishes or ingredients
              </label>
              <Search className="w-4 h-4 text-[#F97316] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="menu-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search menu (e.g. Biryani, Pizza, Burger, Risotto, Noodles, Paneer)..."
                className="w-full pl-10 pr-9 py-2.5 rounded-[8px] bg-white border border-[#FED7AA] text-[#292524] placeholder-[#78716C] form-input-type"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#57534E] hover:text-[#DC2626] cursor-pointer"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-3 flex items-center bg-white p-1 rounded-[8px] border border-[#FED7AA]">
              {[
                { id: 'all', label: 'All Items' },
                { id: 'veg', label: '🟢 Pure Veg' },
                { id: 'non-veg', label: '🔴 Non-Veg' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDietaryFilter(tab.id)}
                  className={`flex-1 py-1.5 px-2.5 rounded-[6px] text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    dietaryFilter === tab.id
                      ? 'bg-[#F97316] text-white'
                      : 'text-[#57534E] hover:text-[#292524]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#F97316] shrink-0" />
              <label htmlFor="menu-sort" className="sr-only">
                Sort dishes by
              </label>
              <select
                id="menu-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full py-2.5 px-3 rounded-[8px] bg-white border border-[#FED7AA] text-[13px] font-medium text-[#292524] cursor-pointer"
              >
                <option value="featured">Sort: Featured Dishes</option>
                <option value="price-asc">Price: Low to High (₹)</option>
                <option value="price-desc">Price: High to Low (₹)</option>
              </select>
            </div>
          </div>

          {/* 12 Attractive Category Cards Navigation */}
          <div>
            <div className="text-[12px] font-bold uppercase tracking-wider text-[#F97316] mb-2.5">
              Select Menu Category
            </div>
            <div
              className="menu-category-grid"
              role="tablist"
              aria-label="Menu Categories"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const IconComponent = CATEGORY_ICONS[category] || Utensils;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`menu-category-card ${isActive ? 'active' : ''}`}
                  >
                    <div className="menu-category-card-left">
                      <span className="menu-category-icon">
                        <IconComponent className="w-4 h-4" />
                      </span>
                      <span className="menu-category-label">{category}</span>
                    </div>
                    <span className="menu-category-count">
                      {categoryCounts[category] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-[#FED7AA]/70 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#57534E]">
            <div className="flex flex-wrap items-center gap-3">
              <span><strong>Dietary Key:</strong></span>
              <span>🟢 <strong>(V)</strong> Vegetarian</span>
              <span>🔴 <strong>(NV)</strong> Non-Vegetarian</span>
              <span><strong>(VG)</strong> Vegan</span>
              <span><strong>(GF)</strong> Gluten-Free</span>
              <span><strong>(S)</strong> Spicy</span>
            </div>
            <div className="flex items-center gap-3">
              <span><strong>Spice Level:</strong></span>
              <span>🌶️ Mild</span>
              <span>🌶️🌶️ Medium</span>
              <span>🌶️🌶️🌶️ Hot</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Menu Content */}
      <section className="py-10 md:py-14">
        <div className="restaurant-container">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-[13px] text-[#57534E]">
            <div>
              Showing <span className="font-semibold text-[#292524] tabular-price">{filteredItems.length}</span>{' '}
              dishes (🟢 {vegItems.length} Veg · 🔴 {nonVegItems.length} Non-Veg)
              {selectedCategory !== 'All Items' && (
                <>
                  {' '}in <span className="font-semibold text-[#F97316]">{selectedCategory}</span>
                </>
              )}
            </div>

            {(selectedCategory !== 'All Items' ||
              searchQuery !== '' ||
              dietaryFilter !== 'all' ||
              sortBy !== 'featured') && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[13px] font-semibold text-[#DC2626] hover:text-[#F97316] underline cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-12 text-center max-w-lg mx-auto my-8 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mx-auto mb-4">
                <UtensilsCrossed className="w-5 h-5 text-[#F97316]" />
              </div>
              <h3 className="heading-h3 text-[#292524] mb-2">No Matching Dishes Found</h3>
              <p className="text-secondary-copy mb-6">
                We couldn’t find any dishes matching your current search or dietary filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-[8px] bg-[#DC2626] text-white btn-type hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                Show Full Menu
              </button>
            </div>
          ) : viewMode === 'cards' ? (
            <div className="space-y-14">
              {vegItems.length > 0 && (
                <div>
                  <div className="mb-6 pb-3 border-b-2 border-[#16A34A] flex items-center justify-between">
                    <h2 className="heading-h3 text-[#292524] flex items-center gap-2">
                      <span>🟢</span>
                      <span>VEGETARIAN SELECTION ({vegItems.length} Dishes)</span>
                    </h2>
                    <span className="text-[12px] font-semibold text-[#16A34A]">
                      100% Pure Vegetarian Preparation
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {vegItems.map((dish) => (
                      <FoodCard key={dish.id} dish={dish} />
                    ))}
                  </div>
                </div>
              )}

              {nonVegItems.length > 0 && (
                <div>
                  <div className="mb-6 pb-3 border-b-2 border-[#DC2626] flex items-center justify-between">
                    <h2 className="heading-h3 text-[#292524] flex items-center gap-2">
                      <span>🔴</span>
                      <span>NON-VEGETARIAN SELECTION ({nonVegItems.length} Dishes)</span>
                    </h2>
                    <span className="text-[12px] font-semibold text-[#DC2626]">
                      Separate Non-Veg Utensils &amp; Handis
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {nonVegItems.map((dish) => (
                      <FoodCard key={dish.id} dish={dish} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : viewMode === 'printed' ? (
            <div className="bg-[#FFFFFF] border-2 border-[#F97316] rounded-[12px] p-6 md:p-10 shadow-sm">
              <div className="text-center pb-8 mb-8 border-b-2 border-[#FED7AA]">
                <div className="text-[12px] font-bold tracking-widest text-[#F97316] uppercase">
                  Authentic Handi Dum Biryani &amp; Multi-Cuisine
                </div>
                <h2 className="heading-h1 text-[#292524] mt-1">biryanitrans</h2>
                <p className="text-[13.5px] text-[#57534E] mt-1">
                  🟢 Pure Vegetarian &amp; 🔴 Non-Vegetarian Sections Clearly Separated
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                  <div className="px-4 py-2.5 rounded-[8px] bg-[#16A34A]/10 border border-[#16A34A]/30 text-[#16A34A] font-bold text-[15px] mb-4 flex items-center justify-between">
                    <span>🟢 VEGETARIAN MENU (V)</span>
                    <span className="text-[12px]">{vegItems.length} Items</span>
                  </div>
                  {vegItems.length === 0 ? (
                    <p className="text-[13px] text-[#78716C] py-4">
                      No vegetarian items in this filter.
                    </p>
                  ) : (
                    <div className="divide-y divide-dashed divide-[#FED7AA]">
                      {vegItems.map(renderPrintedRow)}
                    </div>
                  )}
                </div>

                <div>
                  <div className="px-4 py-2.5 rounded-[8px] bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#DC2626] font-bold text-[15px] mb-4 flex items-center justify-between">
                    <span>🔴 NON-VEGETARIAN MENU (NV)</span>
                    <span className="text-[12px]">{nonVegItems.length} Items</span>
                  </div>
                  {nonVegItems.length === 0 ? (
                    <p className="text-[13px] text-[#78716C] py-4">
                      No non-vegetarian items in this filter.
                    </p>
                  ) : (
                    <div className="divide-y divide-dashed divide-[#FED7AA]">
                      {nonVegItems.map(renderPrintedRow)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#292524] text-[#FFF7ED] text-[13px]">
                      <th className="py-3.5 px-4 font-semibold">Category</th>
                      <th className="py-3.5 px-4 font-semibold">Dish</th>
                      <th className="py-3.5 px-4 font-semibold">Description</th>
                      <th className="py-3.5 px-4 font-semibold">Spice &amp; Tags</th>
                      <th className="py-3.5 px-4 font-semibold">Price</th>
                      <th className="py-3.5 px-4 font-semibold">Veg / Non-Veg</th>
                      <th className="py-3.5 px-4 font-semibold text-right">Order</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#FED7AA] text-[13.5px]">
                    {filteredItems.map((dish) => (
                      <tr key={dish.id} className="hover:bg-[#FFF7ED]/70">
                        <td className="py-3 px-4 font-medium text-[#F97316] whitespace-nowrap">
                          {dish.category}
                        </td>
                        <td className="py-3 px-4 font-semibold text-[#292524]">
                          <Link
                            to={`/menu/${dish.id}`}
                            className="hover:text-[#F97316] transition-colors"
                          >
                            {dish.name}
                          </Link>
                        </td>
                        <td className="py-3 px-4 text-[#57534E]">
                          {dish.description}
                        </td>
                        <td className="py-3 px-4 text-[12px] text-[#57534E] whitespace-nowrap">
                          {renderSpiceIcons(dish.spiceCount)} ·{' '}
                          {dish.dietaryTags.map((t) => `(${t})`).join(' ')}
                        </td>
                        <td className="py-3 px-4 font-bold text-[#292524] tabular-price whitespace-nowrap">
                          ₹{dish.price}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap font-semibold">
                          {dish.isVeg ? (
                            <span className="text-[#16A34A]">🟢 Veg (V)</span>
                          ) : (
                            <span className="text-[#DC2626]">🔴 Non-Veg (NV)</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => addToCart(dish, 1)}
                            className="px-3 py-1.5 rounded-[6px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[12px] font-semibold cursor-pointer"
                          >
                            + Add
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Mandatory Allergen Note & Tax-Inclusive Footer */}
          <div className="mt-14 p-6 rounded-[10px] bg-[#FFFFFF] border border-[#FED7AA] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
              <div className="text-[13px] text-[#57534E]">
                <strong className="text-[#292524]">Allergen &amp; Kitchen Note:</strong> Our dishes are prepared in a kitchen that handles tree nuts (cashews, almonds, pistachios), peanuts, dairy (ghee, paneer, curd), wheat/gluten, soy, and sesame. Vegetarian (🟢) and Non-Vegetarian (🔴) dishes are cooked using separate utensils and handis. Please inform your server of any food allergies before ordering.
              </div>
            </div>
            <div className="text-[13px] font-bold text-[#292524] bg-[#FFF7ED] px-4 py-2.5 rounded-[8px] border border-[#FED7AA] shrink-0">
              All prices are in ₹ (INR) and are inclusive of taxes.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;
