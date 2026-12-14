import heroSpread480Avif from './hero_dining_spread_1794759551546-480w.avif';
import heroSpread800Avif from './hero_dining_spread_1794759551546-800w.avif';
import heroSpread1376Avif from './hero_dining_spread_1794759551546-1376w.avif';
import heroSpread480Webp from './hero_dining_spread_1794759551546-480w.webp';
import heroSpread800Webp from './hero_dining_spread_1794759551546-800w.webp';
import heroSpread1376Webp from './hero_dining_spread_1794759551546-1376w.webp';
import heroSpreadJpg from './hero_dining_spread_1794759551546.jpg';

import interior480Avif from './restaurant_interior_ambience_1794759556399-480w.avif';
import interior800Avif from './restaurant_interior_ambience_1794759556399-800w.avif';
import interior1200Avif from './restaurant_interior_ambience_1794759556399-1200w.avif';
import interior480Webp from './restaurant_interior_ambience_1794759556399-480w.webp';
import interior800Webp from './restaurant_interior_ambience_1794759556399-800w.webp';
import interior1200Webp from './restaurant_interior_ambience_1794759556399-1200w.webp';
import interiorJpg from './restaurant_interior_ambience_1794759556399.jpg';

import saffronBiryani400Avif from './dish_saffron_biryani_1794759552595-400w.avif';
import saffronBiryani800Avif from './dish_saffron_biryani_1794759552595-800w.avif';
import saffronBiryani400Webp from './dish_saffron_biryani_1794759552595-400w.webp';
import saffronBiryani800Webp from './dish_saffron_biryani_1794759552595-800w.webp';
import saffronBiryaniJpg from './dish_saffron_biryani_1794759552595.jpg';

import truffleRisotto400Avif from './dish_truffle_risotto_1794759555157-400w.avif';
import truffleRisotto800Avif from './dish_truffle_risotto_1794759555157-800w.avif';
import truffleRisotto400Webp from './dish_truffle_risotto_1794759555157-400w.webp';
import truffleRisotto800Webp from './dish_truffle_risotto_1794759555157-800w.webp';
import truffleRisottoJpg from './dish_truffle_risotto_1794759555157.jpg';

import vegBiryani400Avif from './veg_paneer_biryani_handi_1794761423894-400w.avif';
import vegBiryani800Avif from './veg_paneer_biryani_handi_1794761423894-800w.avif';
import vegBiryani400Webp from './veg_paneer_biryani_handi_1794761423894-400w.webp';
import vegBiryani800Webp from './veg_paneer_biryani_handi_1794761423894-800w.webp';
import vegBiryaniJpg from './veg_paneer_biryani_handi_1794761423894.jpg';

import nonVegBiryani400Avif from './hyderabadi_chicken_mutton_biryani_1794761425101-400w.avif';
import nonVegBiryani800Avif from './hyderabadi_chicken_mutton_biryani_1794761425101-800w.avif';
import nonVegBiryani400Webp from './hyderabadi_chicken_mutton_biryani_1794761425101-400w.webp';
import nonVegBiryani800Webp from './hyderabadi_chicken_mutton_biryani_1794761425101-800w.webp';
import nonVegBiryaniJpg from './hyderabadi_chicken_mutton_biryani_1794761425101.jpg';

export interface ResponsiveImageAsset {
  src: string;
  avifSrcSet: string;
  webpSrcSet: string;
  width: number;
  height: number;
}

export const HERO_DINING_SPREAD_IMAGE: ResponsiveImageAsset = {
  src: heroSpreadJpg,
  avifSrcSet: `${heroSpread480Avif} 480w, ${heroSpread800Avif} 800w, ${heroSpread1376Avif} 1376w`,
  webpSrcSet: `${heroSpread480Webp} 480w, ${heroSpread800Webp} 800w, ${heroSpread1376Webp} 1376w`,
  width: 1376,
  height: 768,
};

export const RESTAURANT_INTERIOR_IMAGE: ResponsiveImageAsset = {
  src: interiorJpg,
  avifSrcSet: `${interior480Avif} 480w, ${interior800Avif} 800w, ${interior1200Avif} 1200w`,
  webpSrcSet: `${interior480Webp} 480w, ${interior800Webp} 800w, ${interior1200Webp} 1200w`,
  width: 1200,
  height: 670,
};

export const SAFFRON_BIRYANI_IMAGE: ResponsiveImageAsset = {
  src: saffronBiryaniJpg,
  avifSrcSet: `${saffronBiryani400Avif} 400w, ${saffronBiryani800Avif} 800w`,
  webpSrcSet: `${saffronBiryani400Webp} 400w, ${saffronBiryani800Webp} 800w`,
  width: 800,
  height: 597,
};

export const TRUFFLE_RISOTTO_IMAGE: ResponsiveImageAsset = {
  src: truffleRisottoJpg,
  avifSrcSet: `${truffleRisotto400Avif} 400w, ${truffleRisotto800Avif} 800w`,
  webpSrcSet: `${truffleRisotto400Webp} 400w, ${truffleRisotto800Webp} 800w`,
  width: 800,
  height: 597,
};

export const VEG_PANEER_BIRYANI_IMAGE: ResponsiveImageAsset = {
  src: vegBiryaniJpg,
  avifSrcSet: `${vegBiryani400Avif} 400w, ${vegBiryani800Avif} 800w`,
  webpSrcSet: `${vegBiryani400Webp} 400w, ${vegBiryani800Webp} 800w`,
  width: 800,
  height: 597,
};

export const NONVEG_HYDERABADI_BIRYANI_IMAGE: ResponsiveImageAsset = {
  src: nonVegBiryaniJpg,
  avifSrcSet: `${nonVegBiryani400Avif} 400w, ${nonVegBiryani800Avif} 800w`,
  webpSrcSet: `${nonVegBiryani400Webp} 400w, ${nonVegBiryani800Webp} 800w`,
  width: 800,
  height: 597,
};
