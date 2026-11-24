# Saffron & Vine — Modern Fine-Dining Restaurant Website

A complete, customer-facing, multi-page restaurant website built with **React**, **Vite**, **React Router DOM**, **Tailwind CSS / CSS3 Variables**, and **Lucide React**.

## Features & Pages

- **Home (`/`)**: Announcement bar, sticky responsive navigation, hero showcase, welcome story, popular dishes, why choose us, seasonal promotional offers, restaurant ambience, guest reviews preview, reservation call-to-action, and contact summary.
- **About (`/about`)**: Editorial story, mission & vision, food philosophy, chef profiles, ingredient standards, and dining room ambience.
- **Menu (`/menu`)**: Interactive 9-category food menu (*Starters, Soups, Salads, Main Course, Indian Specials, Chinese, Continental, Desserts, Beverages*) with live search, vegetarian/non-veg dietary toggle, price sorting, and direct cart integration.
- **Food Details (`/menu/:id`)**: Dedicated dish view with large photography, ingredients list, dietary information, preparation time, spice profile, pairing notes, quantity stepper, and related dishes.
- **Visual Gallery (`/gallery`)**: Filterable gallery (*Food Photography, Restaurant Interior, Restaurant Exterior, Chef Activities, Dining Experiences, Special Events*) with a keyboard-accessible lightbox modal.
- **Table Reservations (`/reservations`)**: Validated table booking form preventing past dates, with `localStorage` persistence for demo bookings.
- **Guest Reviews (`/reviews`)**: Overall rating breakdown, occasion filters, and sample guest testimonials.
- **Contact (`/contact`)**: Clearly labeled sample contact placeholders, opening hours, map placeholder, and validated inquiry form.
- **Demo Shopping Cart (`/cart`)**: Dynamic subtotal/tax/total calculation, quantity controls, item removal, and `localStorage` persistence.
- **404 Page (`*`)**: Branded not-found page with helpful links back to the homepage and menu.

## Setup & Run Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server (port 3000):**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```
