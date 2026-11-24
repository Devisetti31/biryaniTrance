import React from 'react';
import {
  ChefHat,
  Compass,
  Eye,
  Flame,
  Leaf,
  Award,
  Heart,
  Calendar,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import { CulinaryImage } from '../components/CulinaryImage';
import './About.css';

const IMG_SPREAD = '/src/assets/images/hero_dining_spread_1794759551546.jpg';
const IMG_INDIAN = '/src/assets/images/dish_saffron_biryani_1794759552595.jpg';
const IMG_CONTINENTAL = '/src/assets/images/dish_truffle_risotto_1794759555157.jpg';
const IMG_INTERIOR = '/src/assets/images/restaurant_interior_ambience_1794759556399.jpg';

const chefsData = [
  {
    name: 'Chef Vikramaditya Mehra',
    role: 'Executive Chef & Culinary Director',
    specialty: 'Flame Tandoor, Dum Biryanis & Bold Spice Blends',
    bio: 'With two decades of high-heat kitchen leadership, Chef Mehra leads our signature spice roasting, charcoal tandoor marinades, and copper handi biryanis.',
    image: `${IMG_INTERIOR}?chef=vikramaditya`,
    imagePosition: '75% 45%',
    imageScale: 1.4,
  },
  {
    name: 'Chef Clara Bellini',
    role: 'Head of Continental & Artisan Pasta',
    specialty: 'Hand-Rolled Pasta, Risotto & Wood-Fired Classics',
    bio: 'Trained in Piedmont and Lyon, Chef Bellini oversees our fresh pasta bench, creamy truffle risottos, and crisp pan-seared seafood.',
    image: `${IMG_CONTINENTAL}?chef=clara`,
    imagePosition: '50% 50%',
    imageScale: 1.15,
  },
  {
    name: 'Chef Tenzin Namgyal',
    role: 'Master of Wok & Sweet Creations',
    specialty: 'High-Flame Asian Wok & Decadent Desserts',
    bio: 'Combining blazing Cantonese wok technique with irresistible chocolate, saffron, and pistachio desserts.',
    image: `${IMG_INDIAN}?chef=tenzin`,
    imagePosition: '30% 50%',
    imageScale: 1.25,
  },
];

export const About = () => {
  return (
    <div className="about-page">
      <section className="about-header">
        <div className="restaurant-container">
          <div className="max-w-3xl">
            <div className="caption-type text-[#FBBF24] font-semibold mb-2">
              About biryanitrans · Energetic, Fresh &amp; Flavor-Packed
            </div>
            <h1 className="heading-h1 text-[#FFF7ED] mb-4">
              Where High-Heat Culinary Craft Meets Unstoppable Flavor
            </h1>
            <p className="text-[16px] leading-[1.65] text-[#FFF7ED]/85">
              biryanitrans was built for food lovers who crave bold, sizzling handi biryanis and tandoori dishes served in a vibrant, welcoming space.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FFF7ED]">
        <div className="restaurant-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 rounded-[12px] overflow-hidden border border-[#FED7AA] min-h-[340px] bg-white">
              <CulinaryImage
                src={IMG_SPREAD}
                alt="Communal table spread at biryanitrans"
                className="w-full h-full"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="caption-type text-[#F97316] font-semibold mb-2">
                01. Our Story
              </div>
              <h2 className="heading-h2 text-[#292524] mb-4">
                Born from a Passion for Sizzling Plates and Lively Tables
              </h2>
              <p className="text-body-primary text-[#57534E] mb-4">
                Our journey began in 2018 with a simple mission: bring together 14 authentic regional Veg &amp; Non-Veg Dum Biryanis, the smoky excitement of a live charcoal tandoor, and rich Indian curries under one roof.
              </p>
              <p className="text-body-primary text-[#57534E] mb-6">
                Every dish leaves our open kitchen pass hot, vibrant, and made from scratch—whether you are stopping by for a fast lunch feast or celebrating with friends over dinner.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#FED7AA]">
                <div>
                  <div className="text-[22px] font-bold text-[#F97316] tabular-price">2018</div>
                  <div className="text-[12px] text-[#57534E]">Year Established</div>
                </div>
                <div>
                  <div className="text-[22px] font-bold text-[#DC2626] tabular-price">100%</div>
                  <div className="text-[12px] text-[#57534E]">Fresh Scratch Kitchen</div>
                </div>
                <div>
                  <div className="text-[22px] font-bold text-[#F97316] tabular-price">14</div>
                  <div className="text-[12px] text-[#57534E]">Biryani Varieties</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#FFEDD5]/50 border-y border-[#FED7AA]">
        <div className="restaurant-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="about-card">
              <div className="w-11 h-11 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mb-4">
                <Compass className="w-5 h-5 text-[#F97316]" />
              </div>
              <div className="caption-type text-[#F97316] font-semibold mb-1">
                02. Our Mission
              </div>
              <h3 className="heading-h3 text-[#292524] mb-3">
                Delivering Bold, Craveable Food with Upbeat Hospitality
              </h3>
              <p className="text-body-primary text-[#57534E]">
                To serve exciting, freshly cooked meals made from whole, traceable ingredients while giving every guest fast, warm, and energetic hospitality.
              </p>
            </div>

            <div className="about-card">
              <div className="w-11 h-11 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mb-4">
                <Eye className="w-5 h-5 text-[#DC2626]" />
              </div>
              <div className="caption-type text-[#F97316] font-semibold mb-1">
                03. Our Vision
              </div>
              <h3 className="heading-h3 text-[#292524] mb-3">
                Redefining Modern Fast-Casual &amp; Social Dining
              </h3>
              <p className="text-body-primary text-[#57534E]">
                To prove that fast, vibrant dining can still honor authentic culinary craft—from 24-hour fermented naan doughs to freshly ground masalas and copper dum handis.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FFF7ED]">
        <div className="restaurant-container">
          <SectionTitle
            kicker="04. Our Food Philosophy &amp; Ingredient Quality"
            title="Real Flame, Fresh Produce, Zero Shortcuts"
            subtitle="We pack maximum flavor into every bite by focusing on three kitchen fundamentals."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-7 shadow-xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mb-4">
                <Flame className="w-5 h-5 text-[#F97316]" />
              </div>
              <h3 className="heading-h4 text-[#292524] mb-2">
                Daily Spice Roasting &amp; Marinades
              </h3>
              <p className="text-secondary-copy">
                We roast and grind whole Kashmiri chillies, cardamom, cumin, and peppercorns in-house every morning for unmistakable aroma and punch.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-7 shadow-xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mb-4">
                <Leaf className="w-5 h-5 text-[#16A34A]" />
              </div>
              <h3 className="heading-h4 text-[#292524] mb-2">
                Crisp Farm-Fresh Produce
              </h3>
              <p className="text-secondary-copy">
                Locally harvested greens, heirloom tomatoes, and sustainable proteins delivered daily so every curry and handi pops with freshness.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] p-7 shadow-xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-[#FBBF24] fill-[#FBBF24]" />
              </div>
              <h3 className="heading-h4 text-[#292524] mb-2">
                Fired Fresh When You Order
              </h3>
              <p className="text-secondary-copy">
                No heat lamps—our naan is slapped onto the glowing tandoor wall and our biryanis are unsealed hot the moment your order hits the pass.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FFEDD5]/50 border-y border-[#FED7AA]">
        <div className="restaurant-container">
          <SectionTitle
            kicker="05. Culinary Team"
            title="Meet the Chefs Behind the Flame"
            subtitle="Our kitchen brigade brings passion, speed, and precision to every single plate."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefsData.map((chef) => (
              <article
                key={chef.name}
                className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs overflow-hidden flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFEDD5]">
                  <CulinaryImage
                    src={chef.image}
                    alt={chef.name}
                    imagePosition={chef.imagePosition}
                    imageScale={chef.imageScale}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="text-[12px] font-semibold text-[#F97316] mb-1">
                      {chef.role}
                    </div>
                    <h3 className="heading-h4 text-[#292524] mb-2">{chef.name}</h3>
                    <div className="text-[12px] text-[#DC2626] font-semibold mb-3">
                      Specialty: {chef.specialty}
                    </div>
                    <p className="text-secondary-copy">{chef.bio}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FFF7ED]">
        <div className="restaurant-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="caption-type text-[#F97316] font-semibold mb-2">
                06. Ambience &amp; Guest Experience
              </div>
              <h2 className="heading-h2 text-[#292524] mb-4">
                Why Guests Keep Coming Back for More
              </h2>
              <p className="text-body-primary text-[#57534E] mb-6">
                Our dining space is designed to feel warm, energetic, and welcoming—combining terracotta arches and comfortable booths with the unmistakable aroma of garlic naan and sizzling spices.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: Heart,
                    title: 'Clear Dietary & Spice Options',
                    text: 'Every item is clearly marked Vegetarian or Non-Veg, with customizable mild, medium, or fiery spice levels.',
                  },
                  {
                    icon: Award,
                    title: 'Generous, Shareable Portions',
                    text: 'From overflowing handi biryanis to starter platters, our dishes are built for sharing and enjoying together.',
                  },
                  {
                    icon: ChefHat,
                    title: 'Open-Kitchen Energy',
                    text: 'Watch our chefs unseal dum handis and pull blistered garlic naan straight from the clay oven.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-4 rounded-[8px] bg-[#FFFFFF] border border-[#FED7AA] flex items-start gap-3.5 shadow-2xs"
                    >
                      <div className="w-9 h-9 rounded-[6px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#F97316]" />
                      </div>
                      <div>
                        <h4 className="text-[15px] font-semibold text-[#292524]">
                          {item.title}
                        </h4>
                        <p className="text-[13.5px] text-[#57534E] mt-0.5">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-[12px] overflow-hidden border border-[#FED7AA] min-h-[360px] bg-white">
              <CulinaryImage
                src={IMG_INTERIOR}
                alt="biryanitrans warm restaurant interior"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta-banner">
        <div className="restaurant-container flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="heading-h2 text-white mb-2">
              Come Taste the Flame-Fired Difference Today
            </h2>
            <p className="text-[15px] text-[#FFF7ED]">
              Book a table for your crew or explore all chapters of our menu right now.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Button
              to="/reservations"
              size="lg"
              className="bg-[#DC2626] text-white hover:bg-[#B91C1C] shadow-md"
            >
              <Calendar className="w-4 h-4 text-[#FBBF24]" />
              <span>Book a Table</span>
            </Button>
            <Button
              to="/menu"
              size="lg"
              className="bg-[#292524] text-[#FFF7ED] hover:bg-[#1c1917]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
