export interface ReviewItem {
  id: string;
  customerName: string;
  roleOrContext: string;
  rating: number;
  date: string;
  title: string;
  reviewText: string;
  dishOrdered: string;
  diningType: 'Dinner Reservation' | 'Anniversary Tasting' | 'Family Gathering' | 'Weekend Lunch';
  initials: string;
}

export const reviewsData: ReviewItem[] = [
  {
    id: 'rev-1',
    customerName: 'Ananya Deshmukh',
    roleOrContext: 'Culinary Columnist · Anniversary Dinner',
    rating: 5,
    date: 'October 28, 2026',
    title: 'Unforgettable Saffron Biryani and warm, unhurried hospitality',
    reviewText:
      'When the copper handi was unsealed at our table, the aroma of Kashmiri saffron and caramelized shallots filled the air. Every grain of basmati was distinct and flavorful, and the lamb melted effortlessly. Paired with the warm terracotta ambience, it felt like a true celebration.',
    dishOrdered: 'Royal Saffron Awadhi Dum Biryani',
    diningType: 'Anniversary Tasting',
    initials: 'AD',
  },
  {
    id: 'rev-2',
    customerName: 'Marcus Vance',
    roleOrContext: 'Architecture Partner · Client Dinner',
    rating: 5,
    date: 'October 19, 2026',
    title: 'Seamless marriage of classic Indian craft and modern Continental finesse',
    reviewText:
      'Rarely does a kitchen execute both an authentic Kashmiri Rogan Josh and a Wild Chanterelle & Black Truffle Risotto at this level of precision. The sea bass skin was glass-crisp, the risotto had the exact al dente bite, and our sommelier recommended a spot-on pairing.',
    dishOrdered: 'Wild Chanterelle & Black Truffle Risotto',
    diningType: 'Dinner Reservation',
    initials: 'MV',
  },
  {
    id: 'rev-3',
    customerName: 'Priya & Rohan Kapoor',
    roleOrContext: 'Local Guests · Family Gathering',
    rating: 5,
    date: 'October 11, 2026',
    title: 'Every generation at our table found a new favorite dish',
    reviewText:
      'We booked a table for six for my parents’ anniversary. The Smoked Lasooni Palak Paneer and 24-hour fermented garlic naan were extraordinary, and the staff thoughtfully adjusted spice levels for our younger kids without losing any depth of flavor.',
    dishOrdered: 'Smoked Lasooni Palak & Artisanal Paneer',
    diningType: 'Family Gathering',
    initials: 'PK',
  },
  {
    id: 'rev-4',
    customerName: 'Elena Rostova',
    roleOrContext: 'Hospitality Designer · Weekend Lunch',
    rating: 5,
    date: 'September 30, 2026',
    title: 'An interior that feels like golden hour all evening long',
    reviewText:
      'As an interior designer, I noticed the plaster arches, brass pendant lighting, and deep burgundy banquettes immediately. The Hand-Rolled Black Truffle Ravioli and Hibiscus Pomegranate Spritz were just as thoughtfully composed as the dining room itself.',
    dishOrdered: 'Hand-Rolled Black Truffle & Ricotta Ravioli',
    diningType: 'Weekend Lunch',
    initials: 'ER',
  },
  {
    id: 'rev-5',
    customerName: 'David Chen',
    roleOrContext: 'Food Enthusiast · Dinner Reservation',
    rating: 4,
    date: 'September 22, 2026',
    title: 'Outstanding wok-seared starters and decadent desserts',
    reviewText:
      'The Crispy Honey-Szechuan Lotus Stem had the most addictive crunch and balance of tingle and sweetness. Save room for the Valrhona Dark Chocolate & Saffron Pistachio Tart—the warm ganache against the saffron mascarpone is remarkable.',
    dishOrdered: 'Valrhona Dark Chocolate & Saffron Pistachio Tart',
    diningType: 'Dinner Reservation',
    initials: 'DC',
  },
  {
    id: 'rev-6',
    customerName: 'Siddharth Iyer',
    roleOrContext: 'Regular Guest · Weekend Lunch',
    rating: 5,
    date: 'September 14, 2026',
    title: 'Consistent excellence and attentive dietary care',
    reviewText:
      'Whether you dine in for a vegetarian feast or order from the Continental selection, every plate arrives at the right temperature with clear ingredient transparency. The Rosewater Rasmalai and Saffron Pistachio Lassi are unmatched.',
    dishOrdered: 'Artisanal Saffron & Rose Cardamom Rasmalai',
    diningType: 'Weekend Lunch',
    initials: 'SI',
  },
];

export const ratingSummary = {
  overallRating: 4.9,
  totalReviews: 148,
  Note: 'Sample customer testimonials for frontend demonstration purposes.',
  distribution: [
    { stars: 5, percentage: 89, count: 132 },
    { stars: 4, percentage: 9, count: 13 },
    { stars: 3, percentage: 2, count: 3 },
    { stars: 2, percentage: 0, count: 0 },
    { stars: 1, percentage: 0, count: 0 },
  ],
};
