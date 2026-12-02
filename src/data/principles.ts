import type { ImageMetadata } from 'astro';
import checkoutForm from '../assets/work/principles/checkout-form.png';
import offersAndTotal from '../assets/work/principles/offers-and-total.png';
import swipeGallery from '../assets/work/principles/swipe-gallery.png';
import checkoutFormMobile from '../assets/work/principles/checkout-form-mobile.png';
import offersAndTotalMobile from '../assets/work/principles/offers-and-total-mobile.png';
import swipeGalleryMobile from '../assets/work/principles/swipe-gallery-mobile.png';

export interface Principle {
  title: string;
  body: string;
  result: string;
  visual: 'screenshot' | 'diagram';
  image?: ImageMetadata;
  mobileImage?: ImageMetadata;
  imageAlt?: string;
}

export const principles: Principle[] = [
  {
    title: 'Let people finish typing',
    body: "The checkout form used to flag every field as wrong the moment you left one, sometimes before you'd typed anything. Now each field is checked on its own, only once you've finished with it.",
    result: 'Shipped in 10 campaigns.',
    visual: 'screenshot',
    image: checkoutForm,
    mobileImage: checkoutFormMobile,
    imageAlt: 'Checkout form before and after: before, every empty field shows a red warning after leaving one field; after, only the filled email field is marked valid.',
  },
  {
    title: 'The price you see is the price you pay',
    body: "Add-on offers were converted from the wrong currency, so the total on the page didn't match the card charge. I fixed the maths, and built a \"before you pay\" step that shows only the offers you haven't picked yet.",
    result: "Totals match the charge in every currency. Offers you've already picked don't show up again.",
    visual: 'screenshot',
    image: offersAndTotal,
    mobileImage: offersAndTotalMobile,
    imageAlt: 'A before-you-pay window listing only the two offers not yet picked, next to an order summary whose total matches the pay button.',
  },
  {
    title: 'Swipe instead of arrows',
    body: 'On phones, gallery arrows covered the product photo. I swapped them for a swipe gallery that shows the edge of the next photo, so people swipe without being told.',
    result: 'Arrows no longer cover the photo on phones.',
    visual: 'screenshot',
    image: swipeGallery,
    mobileImage: swipeGalleryMobile,
    imageAlt: 'Phone product gallery on photo 1 of 4 with the next photo peeking in, then after a swipe on photo 2 of 4 with the dots updated.',
  },
  {
    title: 'Fix it once, for every site',
    body: 'Email layouts had been copied from each other so often that editing one could quietly break another. I pulled the copied image code into one shared snippet, so a fix in one place reaches them all.',
    result: '183 email layouts fixed with one change.',
    visual: 'diagram',
  },
];
