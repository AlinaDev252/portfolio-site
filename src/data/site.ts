export const site = {
  name: 'Alina Goiea',
  role: 'Front-end Developer for E-commerce | JavaScript, Twig, Shopify Liquid',
  description:
    'Front-end developer building storefront themes, landing pages and checkout flows for e-commerce.',
  email: 'costachealina25@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alina-goiea-26350b53',
  github: 'https://github.com/AlinaDev252',
  cv: 'Alina_Goiea_Frontend_Developer.pdf',
  ogImage: 'og-image.png',
  hero: {
    headline: 'I spent nine years on the operations side of orders. Now I build the pages that create them.',
    intro:
      'Six years of front-end, four of them on a live e-commerce platform: storefront themes, campaign pages and checkouts that real shoppers use every day.',
  },
  career: [
    {
      dates: '2011–2019',
      title: 'Operations manager',
      text: 'Led customer service and the ERP rollout at Azelis',
    },
    {
      dates: '2020–2022',
      title: 'Learned front-end',
      text: 'Taught myself, then built and shipped Vue 3 apps with Firebase as a freelancer',
    },
    {
      dates: '2022–now',
      title: 'Front-end developer',
      text: 'Store themes, 100+ campaign pages and checkouts at Marbill',
    },
  ],
};

export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
};
