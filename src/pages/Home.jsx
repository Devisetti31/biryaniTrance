import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Sparkles,
  ChefHat,
  Leaf,
  Award,
  HeartHandshake,
  MapPin,
  Phone,
  Clock,
  Utensils,
  Flame,
  Soup,
  Salad,
  UtensilsCrossed,
  Pizza,
  Sandwich,
  IceCreamCone,
  Coffee,
} from 'lucide-react';
import { menuData, MENU_CATEGORIES, specialOffersData } from '../data/menuData';
import { reviewsData } from '../data/reviewsData';
import { FoodCard } from '../components/FoodCard';
import { ReviewCard } from '../components/ReviewCard';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import { CulinaryImage } from '../components/CulinaryImage';
import {
  HERO_DINING_SPREAD_IMAGE,
  RESTAURANT_INTERIOR_IMAGE,
  VEG_PANEER_BIRYANI_IMAGE,
  NONVEG_HYDERABADI_BIRYANI_IMAGE,
} from '../assets/images';
import './Home.css';

const CATEGORY_ICONS = {
  'All Items': Utensils,
  Starters: Flame,
  Soups: Soup,
  Salads: Salad,
  'Indian Main Course': ChefHat,
  Biryani: Sparkles,
  Chinese: UtensilsCrossed,
  Continental: Award,
  Pizza: Pizza,
  Burgers: Sandwich,
  Desserts: IceCreamCone,
  Beverages: Coffee,
};

export const Home = () => {
  const [selectedHomeCategory, setSelectedHomeCategory] = useState('All Items');
  const [biryaniTab, setBiryaniTab] = useState('all');

  const categoryDishes =
    selectedHomeCategory === 'All Items'
      ? menuData.slice(0, 12)
      : menuData.filter((item) => item.category === selectedHomeCategory);

  const allBiryanis = menuData.filter((item) => item.category === 'Biryani');
  const displayedBiryanis = allBiryanis.filter((item) => {
    if (biryaniTab === 'veg') return item.isVeg;
    if (biryaniTab === 'non-veg') return !item.isVeg;
    return true;
  });

  const featuredReviews = reviewsData.slice(0, 3);

  const getCategoryCount = (category) => {
    if (category === 'All Items') return menuData.length;
    return menuData.filter((item) => item.category === category).length;
  };

  return (
    <div className="home-page">
      {/* SECTION 1: HOME (Hero Section) */}
      <section id="home" className="home-hero-section">
        <div className="home-hero-bg">
          <CulinaryImage
            src={HERO_DINING_SPREAD_IMAGE}
            alt="biryanitrans sizzling signature dishes spread"
            priority
            sizes="100vw"
            className="w-full h-full"
          />
          <div className="home-hero-overlay" />
        </div>

        <div className="restaurant-container home-hero-content">
          <div className="max-w-2xl">
            <div className="caption-type text-[#FBBF24] mb-3 flex items-center gap-2">
              <span className="font-semibold">biryanitrans · 12 Menu Categories &amp; 14 Signature Dum Biryanis</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F97316] font-semibold">Hot &amp; Fresh</span>
            </div>

            <h1 className="heading-h1 text-[#FFF7ED] mb-5">
              Welcome to biryanitrans — Authentic Handi Dum Biryanis &amp; Multi-Cuisine Feast
            </h1>

            <p className="text-[16px] leading-[1.65] text-[#FFF7ED]/90 mb-8 max-w-xl">
              Explore Starters, Soups, Salads, Indian Main Course, Biryani, Chinese, Continental, Pizza, Burgers, Desserts, and Beverages—prepared across strictly separated 🟢 Veg &amp; 🔴 Non-Veg kitchens.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button to="/menu" variant="primary" size="lg">
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                to="/reservations"
                size="lg"
                className="bg-[#F97316] text-white hover:bg-[#EA580C]"
              >
                <Calendar className="w-4 h-4 text-[#FBBF24]" />
                <span>Book a Table</span>
              </Button>
            </div>

            {/* Key highlights bar */}
            <div className="mt-12 pt-8 border-t border-[#FFF7ED]/20 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="text-[20px] font-bold text-[#FBBF24] tabular-price">12 Categories</div>
                <div className="text-[12px] text-[#FFF7ED]/80">🟢 Veg &amp; 🔴 Non-Veg Dishes</div>
              </div>
              <div>
                <div className="text-[20px] font-bold text-[#F97316] tabular-price">₹110 – ₹460</div>
                <div className="text-[12px] text-[#FFF7ED]/80">Inclusive of Taxes</div>
              </div>
              <div>
                <div className="text-[20px] font-bold text-[#FBBF24] tabular-price">4.9 ★</div>
                <div className="text-[12px] text-[#FFF7ED]/80">Guest Dining Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MENU (12 Category Cards Navigation + Menu Cards + Biryani Showcase + Special Offers) */}
      <div id="menu" className="home-section-anchor">
        {/* Interactive 12-Category Cards & Menu Cards Section */}
        <section className="py-16 md:py-24 bg-[#FFF7ED] border-b border-[#FED7AA]">
          <div className="restaurant-container">
            <SectionTitle
              kicker="Explore by Category · 12 Curated Sections"
              title="Browse Our Menu Categories"
              subtitle="Select any category card below to filter and explore dishes from Starters, Soups, Salads, Indian Main Course, Biryani, Chinese, Continental, Pizza, Burgers, Desserts, and Beverages."
            />

            {/* 12 Category Navigation Cards */}
            <div
              className="home-category-grid"
              role="tablist"
              aria-label="Menu Categories"
            >
              {MENU_CATEGORIES.map((category) => {
                const isSelected = selectedHomeCategory === category;
                const IconComponent = CATEGORY_ICONS[category] || Utensils;
                const itemCount = getCategoryCount(category);

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedHomeCategory(category)}
                    className={`home-category-card ${isSelected ? 'active' : ''}`}
                  >
                    <div className="home-category-card-top">
                      <span className="home-category-icon-wrap">
                        <IconComponent className="w-4 h-4" />
                      </span>
                      <span className="home-category-count">
                        {itemCount} {itemCount === 1 ? 'item' : 'items'}
                      </span>
                    </div>
                    <span className="home-category-name">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="heading-h3 text-[#292524]">
                  {selectedHomeCategory === 'All Items'
                    ? 'Featured Menu Items Across All Categories'
                    : `${selectedHomeCategory} (${categoryDishes.length} Dishes)`}
                </h3>
                <p className="text-[13px] text-[#57534E]">
                  Showing menu cards for <strong className="text-[#292524]">{selectedHomeCategory}</strong> — click &ldquo;Add to Cart&rdquo; on any card to order.
                </p>
              </div>
              <Link
                to={
                  selectedHomeCategory === 'All Items'
                    ? '/menu'
                    : `/menu?category=${encodeURIComponent(selectedHomeCategory)}`
                }
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#DC2626] hover:text-[#F97316]"
              >
                <span>Open {selectedHomeCategory} in Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {categoryDishes.map((dish) => (
                <FoodCard key={dish.id} dish={dish} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button to="/menu" variant="primary" size="lg">
                <span>View Complete Menu ({menuData.length} Dishes)</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* All-Types Biryani Showcase Section (Veg & Non-Veg) */}
        <section className="py-16 md:py-24 bg-[#FFF7ED] border-b border-[#FED7AA]">
          <div className="restaurant-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <div className="caption-type text-[#F97316] font-semibold mb-2">
                  biryanitrans Crown Jewel · 🔴 8 Non-Veg &amp; 🟢 6 Veg Varieties
                </div>
                <h2 className="heading-h2 text-[#292524]">
                  Biryani — All Veg &amp; Non-Veg Handi Varieties
                </h2>
                <p className="mt-2 text-body-primary text-[#57534E]">
                  Every regional style—Hyderabadi, Lucknowi, Kolkata, Malabar, Andhra, Dindigul, Tandoori Paneer, Jackfruit, and Ghee Roast—slow-cooked in sealed handis.
                </p>
              </div>

              {/* Interactive Veg / Non-Veg / All Biryani Filter Tabs */}
              <div
                className="home-biryani-tabs"
                role="tablist"
                aria-label="Filter biryanis by dietary type"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={biryaniTab === 'all'}
                  onClick={() => setBiryaniTab('all')}
                  className={`home-biryani-tab ${biryaniTab === 'all' ? 'active-red' : ''}`}
                >
                  All Biryanis ({allBiryanis.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={biryaniTab === 'non-veg'}
                  onClick={() => setBiryaniTab('non-veg')}
                  className={`home-biryani-tab ${biryaniTab === 'non-veg' ? 'active-red' : ''}`}
                >
                  <span>🔴 Non-Veg (8)</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={biryaniTab === 'veg'}
                  onClick={() => setBiryaniTab('veg')}
                  className={`home-biryani-tab ${biryaniTab === 'veg' ? 'active-green' : ''}`}
                >
                  <span>🟢 Veg (6)</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {displayedBiryanis.map((dish) => (
                <FoodCard key={dish.id} dish={dish} />
              ))}
            </div>
          </div>
        </section>

        {/* Special Offers Section */}
        <section className="py-16 md:py-24 bg-[#FFF7ED] border-b border-[#FED7AA]">
          <div className="restaurant-container">
            <SectionTitle
              kicker="Sizzling Deals &amp; Combos · Promotional Content"
              title="Special Biryani &amp; Feast Offers"
              subtitle="Sample promotional combo deals designed for weeknight cravings and weekend group feasts."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {specialOffersData.map((offer) => (
                <div
                  key={offer.id}
                  className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch"
                >
                  <div className="md:col-span-5 min-h-[220px]">
                    <CulinaryImage
                      src={offer.image}
                      alt={offer.title}
                      sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 40vw, 240px"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="md:col-span-7 p-6 md:p-7 flex flex-col justify-between">
                    <div>
                      <div className="text-[12px] font-semibold text-[#F97316] mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24]" />
                        <span>{offer.tag}</span>
                      </div>
                      <h3 className="heading-h3 text-[#292524] mb-2">{offer.title}</h3>
                      <p className="text-secondary-copy mb-4">{offer.description}</p>
                    </div>

                    <div className="pt-4 border-t border-[#FED7AA] flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-[18px] font-bold text-[#DC2626] tabular-price">
                          {offer.priceText}
                        </div>
                        <div className="text-[12px] text-[#57534E]">{offer.validityText}</div>
                      </div>
                      <Button to={offer.ctaLink} variant="primary" size="sm">
                        {offer.ctaText}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 3: REVIEWS (Customer Reviews Section) */}
      <section
        id="reviews"
        className="home-section-anchor py-16 md:py-24 bg-[#FFF7ED] border-b border-[#FED7AA]"
      >
        <div className="restaurant-container">
          <SectionTitle
            kicker="Guest Testimonials · Sample Demonstration Reviews"
            title="What Food Lovers Are Saying"
            subtitle="See why guests rave about our 14 signature biryanis, generous portions, and upbeat hospitality."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#DC2626] hover:text-[#F97316] transition-colors"
            >
              <span>View All Guest Reviews &amp; Ratings Summary</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: RESERVATIONS (Call-to-Action Section) */}
      <section id="reservations" className="home-cta-banner">
        <div className="restaurant-container text-center max-w-3xl">
          <div className="caption-type text-[#FBBF24] font-bold mb-2">
            Craving Authentic Dum Biryani? · Book Your Spot or Order Now
          </div>
          <h2 className="heading-h2 text-white mb-4">
            Lock In Your Table at biryanitrans Tonight
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#FFF7ED] mb-8">
            Planning a group hangout, family dinner, or craving our Veg &amp; Non-Veg Handi Biryanis? Reserve your table online in seconds or jump straight into our menu.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              to="/reservations"
              size="lg"
              className="bg-[#DC2626] text-white hover:bg-[#B91C1C] shadow-md"
            >
              <Calendar className="w-4 h-4 text-[#FBBF24]" />
              <span>Book a Table Now</span>
            </Button>
            <Button
              to="/menu"
              size="lg"
              className="bg-[#292524] text-[#FFF7ED] hover:bg-[#1c1917]"
            >
              <span>View Complete Menu</span>
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 5: ABOUT (About biryanitrans, Why Choose Us & Ambience) */}
      <div id="about" className="home-section-anchor">
        {/* Welcome / Story Section */}
        <section className="py-16 md:py-24 bg-[#FFEDD5]/40 border-b border-[#FED7AA]">
          <div className="restaurant-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="caption-type text-[#F97316] font-semibold mb-2">
                  About biryanitrans
                </div>
                <h2 className="heading-h2 text-[#292524] mb-4">
                  Two-Year Aged Basmati, Whole-Spice Masalas, and Real Dum Cooking
                </h2>
                <p className="text-body-primary text-[#57534E] mb-4">
                  At <strong>biryanitrans</strong>, we prepare separate spice masalas and rice varieties for each regional style, from long-grain Himalayan basmati for Hyderabadi and Lucknowi handis to fragrant short-grain Kaima and Seeraga Samba rice for our coastal Malabar and Dindigul specials.
                </p>
                <p className="text-body-primary text-[#57534E] mb-6">
                  Our kitchen strictly separates 🟢 Vegetarian and 🔴 Non-Vegetarian preparation zones, utensils, and handis so families and young professionals can dine with complete confidence.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 pt-2">
                  <div className="p-4 rounded-[8px] bg-[#FFFFFF] border border-[#FED7AA]">
                    <div className="text-[15px] font-semibold text-[#292524] mb-1">
                      🔴 8 Non-Veg Handi Biryanis
                    </div>
                    <p className="text-[13px] text-[#57534E]">
                      Hyderabadi Mutton, Lucknowi Lamb, Chicken Tikka, Kolkata Aloo-Egg, Malabar Prawn, Andhra &amp; Dindigul.
                    </p>
                  </div>
                  <div className="p-4 rounded-[8px] bg-[#FFFFFF] border border-[#FED7AA]">
                    <div className="text-[15px] font-semibold text-[#292524] mb-1">
                      🟢 6 Pure Veg Handi Biryanis
                    </div>
                    <p className="text-[13px] text-[#57534E]">
                      Zafrani Paneer Tikka, Awadhi Kathal (Jackfruit), Subz Hyderabadi, Gutti Vankaya, Mushroom Ghee Roast &amp; Soya Chaap.
                    </p>
                  </div>
                </div>

                <div>
                  <Button to="/about" variant="outline">
                    <span>Discover Our Kitchen Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch">
                <div className="rounded-[12px] overflow-hidden border border-[#FED7AA] h-full min-h-[280px] bg-white">
                  <CulinaryImage
                    src={NONVEG_HYDERABADI_BIRYANI_IMAGE}
                    alt="Non-Veg Hyderabadi, Kolkata, and Malabar Biryanis in copper bowls"
                    sizes="(max-width: 1023px) 45vw, 280px"
                    className="w-full h-full"
                  />
                </div>
                <div className="rounded-[12px] overflow-hidden border border-[#FED7AA] h-full min-h-[280px] bg-white">
                  <CulinaryImage
                    src={VEG_PANEER_BIRYANI_IMAGE}
                    alt="Vegetarian Paneer Tikka and Jackfruit Handi Dum Biryani"
                    sizes="(max-width: 1023px) 45vw, 280px"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 md:py-24 bg-[#FFEDD5]/35">
          <div className="restaurant-container">
            <SectionTitle
              kicker="Our Promise · Fast, Fresh &amp; Flavorful"
              title="Why Guests Love biryanitrans"
              subtitle="Everything we do is built around bold taste, top-tier ingredients, and an upbeat dining experience."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                {
                  icon: Leaf,
                  title: 'Fresh Ingredients',
                  description:
                    'Daily deliveries of crisp farm vegetables, premium meats, and aromatic herbs prepped every morning.',
                },
                {
                  icon: ChefHat,
                  title: 'Experienced Chefs',
                  description:
                    'Passionate culinary ustads mastering dum handi biryanis, high-heat tandoor, and wok searing.',
                },
                {
                  icon: Award,
                  title: 'Quality Food',
                  description:
                    'Zero shortcuts—every marinade, spice rub, and saffron infusion is crafted in-house.',
                },
                {
                  icon: Utensils,
                  title: 'Comfortable Dining',
                  description:
                    'Vibrant, welcoming booths and spacious group tables built for families and young professionals.',
                },
                {
                  icon: HeartHandshake,
                  title: 'Excellent Service',
                  description:
                    'Fast, friendly hospitality with clear 🟢 Veg & 🔴 Non-Veg labeling and spice customization.',
                },
              ].map((feature) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mb-4">
                        <IconComponent className="w-5 h-5 text-[#F97316]" />
                      </div>
                      <h3 className="heading-h4 text-[#292524] mb-2">{feature.title}</h3>
                      <p className="text-secondary-copy">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Restaurant Experience / Ambience Section */}
        <section className="py-16 md:py-24 bg-[#FFEDD5]/35 border-t border-[#FED7AA]">
          <div className="restaurant-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-7 rounded-[12px] overflow-hidden border border-[#FED7AA] min-h-[340px] bg-white">
                <CulinaryImage
                  src={RESTAURANT_INTERIOR_IMAGE}
                  alt="biryanitrans warm dining room interior"
                  sizes="(max-width: 1023px) calc(100vw - 40px), 680px"
                  className="w-full h-full"
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-7 md:p-9 shadow-xs">
                <div className="caption-type text-[#F97316] font-semibold mb-2">
                  The Dining Vibe · Warm &amp; Energetic
                </div>
                <h2 className="heading-h2 text-[#292524] mb-4">
                  Built for Families, Young Professionals &amp; Biryani Lovers
                </h2>
                <p className="text-body-primary text-[#57534E] mb-4">
                  Step inside our glowing dining hall where warm arches, open-kitchen sizzle, and plush booth seating create an inviting energy from lunch through late-night dinner.
                </p>
                <p className="text-body-primary text-[#57534E] mb-6">
                  Watch our chefs unseal steaming copper dum handis right at your table or gather your friends around a feast loaded with shareable platters.
                </p>

                <div className="space-y-2.5 text-[14px] text-[#292524] mb-7">
                  <div className="flex items-center justify-between py-2 border-b border-[#FED7AA]">
                    <span className="font-medium">Main Dining Hall</span>
                    <span className="text-[#57534E]">Up to 68 Guests</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-[#FED7AA]">
                    <span className="font-medium">Group Feast Lounge</span>
                    <span className="text-[#57534E]">8 – 18 Guests</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-[#FED7AA]">
                    <span className="font-medium">Express Takeaway &amp; Counter</span>
                    <span className="text-[#57534E]">10 Seats</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button to="/about" variant="secondary">
                    Read Our Story
                  </Button>
                  <Button to="/reservations" variant="primary">
                    Reserve Your Table
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 6: CONTACT (Contact Preview Section) */}
      <section id="contact" className="home-contact-section">
        <div className="restaurant-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-6 flex items-start gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#F97316]" />
              </div>
              <div>
                <h3 className="heading-h5 text-[#292524] mb-1">Location (Placeholder)</h3>
                <p className="text-secondary-copy mb-2">
                  [Sample Address Placeholder: Suite 100, Culinary District — Replace with actual address]
                </p>
                <Link
                  to="/contact"
                  className="text-[13px] font-semibold text-[#DC2626] hover:text-[#F97316] inline-flex items-center gap-1"
                >
                  <span>Get Directions &amp; Map Info</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-6 flex items-start gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#F97316]" />
              </div>
              <div>
                <h3 className="heading-h5 text-[#292524] mb-1">Opening Hours</h3>
                <p className="text-secondary-copy">
                  Mon – Thu: 11:00 AM – 10:30 PM
                  <br />
                  Fri – Sun: 11:00 AM – 11:30 PM
                </p>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-6 flex items-start gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#F97316]" />
              </div>
              <div>
                <h3 className="heading-h5 text-[#292524] mb-1">Order &amp; Booking Desk</h3>
                <p className="text-secondary-copy mb-2">
                  Phone: [Sample Phone: +91 00000 00000]
                  <br />
                  Email: [orders@biryanitrans.example.com]
                </p>
                <Link
                  to="/contact"
                  className="text-[13px] font-semibold text-[#DC2626] hover:text-[#F97316] inline-flex items-center gap-1"
                >
                  <span>Send an Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
