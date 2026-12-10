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
  visual: 'screenshot' | 'diagram' | 'text';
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
    title: "A dropdown that doesn't break the cart",
    body: "Products with many sizes needed a compact picker, but a standard dropdown quietly broke add to cart. The platform script only listens for clicks on its own variant items, and a native select never sends them. So I kept those items and built the dropdown around them. Two options show as buttons, and three or more fold into a list that works with the keyboard, closes on Escape and tells screen readers whether it's open.",
    result: 'Now in 12 product page templates.',
    visual: 'text',
  },
  {
    title: 'Fix it once, for every site',
    body: 'Email layouts had been copied from each other so often that editing one could quietly break another. I pulled the copied image code into one shared snippet, so a fix in one place reaches them all.',
    result: '183 email layouts fixed with one change.',
    visual: 'diagram',
  },
  {
    title: 'The pay button should match the page',
    body: "A payment provider's widget kept its Pay button green on every branded payment page, and earlier attempts to recolour it had failed. The green wasn't a background colour. It was a gradient image painted on top, behind the widget's own !important rule. I outranked that rule with a more specific selector, switched the gradient off, added hover and disabled states, and set a watcher that removes the colours the widget puts back.",
    result: "The Pay button now takes the page's brand colour, checked live.",
    visual: 'text',
  },
  {
    title: "Accepting cookies shouldn't break the login",
    body: 'Some shoppers clicked Accept on the cookie banner on the login page and got a "Page expired" error. Cloudflare\'s security check hands that page over as a form submission, and the banner reloaded it, which sent the form again without its security token. I made the banner open the page fresh instead of reloading it.',
    result: 'Fixed once in the shared cookie banner, so every site got the fix.',
    visual: 'text',
  },
];
