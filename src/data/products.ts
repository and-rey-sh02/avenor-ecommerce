import { Product, Category, Brand } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Outerwear', slug: 'outerwear' },
  { id: 'cat-2', name: 'Tops & Shirts', slug: 'tops' },
  { id: 'cat-3', name: 'Trousers', slug: 'trousers' },
  { id: 'cat-4', name: "Men's Footwear", slug: 'footwear' },
  { id: 'cat-5', name: 'Accessories & Bags', slug: 'accessories' },
  { id: 'cat-6', name: 'Jewelry', slug: 'jewelry' },
];

export const BRANDS: Brand[] = [
  { id: 'brand-1', name: 'AVENOR Studio', slug: 'avenor-studio' },
  { id: 'brand-2', name: 'Atelier Noir', slug: 'atelier-noir' },
  { id: 'brand-3', name: 'Monolith Design', slug: 'monolith-design' },
  { id: 'brand-4', name: 'Vanguard Tailoring', slug: 'vanguard-tailoring' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Obsidian Cashmere Overcoat',
    slug: 'obsidian-cashmere-overcoat',
    price: 1250,
    originalPrice: 1450,
    description: 'Crafted from the finest pure Italian cashmere, the Obsidian Overcoat embodies effortless sophistication. Its structured silhouette and minimalist concealed placket make it a timeless foundation for any modern wardrobe. Designed in Paris, tailored in Italy.',
    details: [
      '100% Premium Double-Faced Cashmere',
      'Architectural shoulders with concealed horn button placket',
      'Dual exterior welt pockets and interior passport pocket',
      'Cupro lining for frictionless layering',
      'Clean hand-finished blind seams'
    ],
    materials: '100% Cashmere, Cupro Lining',
    origin: 'Handcrafted in Biella, Italy',
    category: CATEGORIES[0],
    brand: BRANDS[0],
    images: [
      {
        id: 'img-1-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmTG3qrZNQeluwHmSN_FnS77JJbbx3JttSuwVm8T3CsslimHwRr5V_LJmTOzEPTXzewxcZRGnwXNWelSUw2gpehZk4LlaaaZq8i96LHMMoH6Sq01UBwVBk2QkqVZQA_keCsyA0dg70SEHf0lGTRVqv2n0smZMDU2gCrDjlE06Dwo5WqBrYjfA886rAkphu0CXf4jBFsah8HUpwrns-ErOYCNbabmM4PCdsbCb7eSMIDRCK9EcHmH42Iw',
        alt: 'Obsidian Cashmere Overcoat front view hanging',
        isMain: true
      },
      {
        id: 'img-1-2',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABDitbH2b0uPdr0GbgnImzRmvwyd-xdvzlDk6WSx4guzQn3pmAVwvmDII36HUGfRlF-J-xPJONCtbVZzAyYIzh5DYpX8rovNT88V8UP5BDuH92yAlcgud5wVMRQ3-Pnf1sZ57W7GGLi3qS-grdm75BKDoY0o-3ZRKG-MirJ05h7npx4y9YRnddPXR_d0bI0BE-p8pe96jGG3-DPfsarORbaLh6uNZQpSfnCnWuGLlnOj6_WlaGaiX-og',
        alt: 'Cashmere texture closeup'
      },
      {
        id: 'img-1-3',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzBfVyCR9Mr0beLQmsWs46GTGaAbf4FM9vOEBz4TYeqal_875RPfnY0jFaryI0VGckhkf9AIgpsU7bd__MXlTD_6ungh_PrSWWHU2EUq6DoLO7e4uKjxGIX-sOCy8NCDHJ1rh68ziD0qXe13LsL8SqHF7np508epOEMG9EUOkgmcKw_xX9vhBY4XxqO-SfKY19nQ8jzxBkNc9Ba_5UQF2lUCTmHjNXat0ne9x--3T7P1lqqMQS5pSVyg',
        alt: 'Matte horn buttons closeup'
      }
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-a-black-coat-40348-large.mp4',
    sizes: [
      { id: 's-1', name: 'S', available: true },
      { id: 's-2', name: 'M', available: true },
      { id: 's-3', name: 'L', available: true },
      { id: 's-4', name: 'XL', available: false }
    ],
    colors: ['Pitch Black', 'Charcoal'],
    gender: 'unisex',
    isNewArrival: true,
    isBestseller: true,
    featured: true,
    rating: 4.9,
    reviewsCount: 18
  },
  {
    id: 'prod-2',
    title: 'Structured Wool Coat',
    slug: 'structured-wool-coat',
    price: 895,
    description: 'Double-breasted tailored coat with sharp notched lapels and sculpted shoulders. Constructed from heavy virgin wool for warmth and architectural drape.',
    details: [
      '100% Virgin Melton Wool',
      'Double-breasted six-button closure',
      'Structural chest canvas construction',
      'Deep back vent for fluid motion'
    ],
    materials: '100% Virgin Wool',
    origin: 'Made in Portugal',
    category: CATEGORIES[0],
    brand: BRANDS[0],
    images: [
      {
        id: 'img-2-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEkE4ccmjO5R_nOz9ZxUt3JsQT8OW2SwA9BbTWogXfbwURWWNI5Je3GduV5aCc7pvdUlkM_0IdQUKgB9bbwuwhNp_lZcAeKNlkmDazI2mgltySOESxq8vCHlsMaOFVQUxna4r5ytcEsjSvwcpY4rSEs9_enD-1EZHJgoTQCeezOfUwfrW4QNbsmYmzPYcbPyfiu23p2sxsrAKIcKw6BjwtEWj0Y9Z3LW0CjDbfCgdaYJDJl-Bdq_c6dg',
        alt: 'Structured Wool Coat front',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: 'S', available: true },
      { id: 's-2', name: 'M', available: true },
      { id: 's-3', name: 'L', available: true },
      { id: 's-4', name: 'XL', available: true }
    ],
    colors: ['Deep Black'],
    gender: 'men',
    isNewArrival: true,
    featured: true,
    rating: 4.8,
    reviewsCount: 12
  },
  {
    id: 'prod-3',
    title: 'Asymmetric Silk Blouse',
    slug: 'asymmetric-silk-blouse',
    price: 450,
    description: 'Minimalist fluid silk blouse featuring an asymmetrical neckline drape. Designed to catch light subtly with rich midnight drape.',
    details: [
      '100% Mulberry Silk Crepe de Chine',
      'Asymmetric shoulder drape',
      'Concealed side zipper',
      'French seam finishing'
    ],
    materials: '100% Mulberry Silk',
    origin: 'Crafted in Lyon, France',
    category: CATEGORIES[1],
    brand: BRANDS[1],
    images: [
      {
        id: 'img-3-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1zktpX01sjsMMUnB_XAcUweDxJp-20GMjCJD_gIvtKvzxl2nxM6zlYnxuVt1nO8bH_Y-WgA6m_HtiPc9Hic-x21g0AFVMkbInMoG0i8GWA0N3wRjjX1ScMuAV2S-BViKwhG8mo-PyNIfkaXmZo55RT_PA_Z6NWpzwPW9R9nOZKsykpfM8uMbInjq74MiznUDT00Gr1t7j424wldEt6I2EAx8S6GYDwY3luuwS2JdRFbWSitXIGk_-Mg',
        alt: 'Asymmetric Silk Blouse drape detail',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: 'S', available: true },
      { id: 's-2', name: 'M', available: true },
      { id: 's-3', name: 'L', available: false }
    ],
    colors: ['Midnight Charcoal'],
    gender: 'women',
    isNewArrival: true,
    featured: true,
    rating: 4.7,
    reviewsCount: 8
  },
  {
    id: 'prod-4',
    title: 'Tailored Wide-Leg Trousers',
    slug: 'tailored-wide-leg-trousers',
    price: 520,
    description: 'Architectural trousers with deep front pleats and a sweeping wide-leg silhouette. Engineered from crease-resistant worsted wool.',
    details: [
      '100% Worsted Italian Wool',
      'High-waisted fit with inner grip waistband',
      'Deep double front pleats',
      'Hidden tab closure with horn button'
    ],
    materials: 'Worsted Wool',
    origin: 'Made in Italy',
    category: CATEGORIES[2],
    brand: BRANDS[3],
    images: [
      {
        id: 'img-4-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsQQas7hr3LGj_E5D0D31Ar3gc50etm4tSj2PnWIPFWNnFrFsTwCVoKHSvaDV50epy7qADfFm4w7-LmkE7aLRBP1fBtoR4c-QZzqEZNMTHZ6SsdomDkxH2Qj-XQiR8F5dbY-fw1OU28gWWj_F7rVqXMJbJIl5T05ymTBwgFbHPT5f607D-_9NNyp6LqmkRx5mSItrhQCmuivE_Jg-Y494GRV3_-JRgHMAizk4y-AI52i8NdIn47f_o5Q',
        alt: 'Tailored Wide-Leg Trousers flatlay',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: '38', available: true },
      { id: 's-2', name: '39', available: true },
      { id: 's-3', name: '40', available: true },
      { id: 's-4', name: '41', available: true },
      { id: 's-5', name: '42', available: true }
    ],
    colors: ['Onyx Black'],
    gender: 'unisex',
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 22
  },
  {
    id: 'prod-5',
    title: 'Architectural Silver Ring',
    slug: 'architectural-silver-ring',
    price: 280,
    description: 'Solid sterling silver ring featuring razor-sharp geometric bevels and a brushed matte obsidian finish. Hand carved in Germany.',
    details: [
      '925 Sterling Silver',
      'Matte brushed oxidation finish',
      'Engraved AVENOR mark inside',
      'Includes leather dust pouch'
    ],
    materials: '925 Sterling Silver',
    origin: 'Berlin, Germany',
    category: CATEGORIES[5],
    brand: BRANDS[2],
    images: [
      {
        id: 'img-5-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDq0oHNuPyCvEPCx0xh2WLiW01AnZsXhgRoaBAYQqbK2-APPVcC9MgGgYOWiurHiLIbYEJ5-Ty6hS1Gx9PHDE26MOj5U4pQOqAGj4f0gijpNUyGaCXeL0hfJJf-kTJooIH9zO9F6pgRqTNXFpOGlzUshidTHF4S9ylQZPXVQ0zjgDUvZK-NJP2O6n6wJu4FhXo1Uo74gKltW5juHBfLnIcS_hJ0yYzHpWTVfBz6S7rAWwEoGRUie183nA',
        alt: 'Architectural Silver Ring on stone',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: 'S (18mm)', available: true },
      { id: 's-2', name: 'M (20mm)', available: true },
      { id: 's-3', name: 'L (22mm)', available: true }
    ],
    colors: ['Silver Matte'],
    gender: 'unisex',
    isNewArrival: true,
    rating: 5.0,
    reviewsCount: 14
  },
  {
    id: 'prod-6',
    title: 'Aero Runner Sneaker',
    slug: 'aero-runner-sneaker',
    price: 295,
    description: 'Sleek matte monochrome sneaker with ergonomic rubber outsole and premium nappa leather overlays. Designed for quiet urban speed.',
    details: [
      'Italian Calf Nappa Leather & Technical Nylon',
      'Custom shock-absorbing EVA rubber sole',
      'Monochrome embossed logo at lateral heel',
      'Padded collar and removable antibacterial footbed'
    ],
    materials: 'Calf Leather & Rubber',
    origin: 'Handcrafted in Civitanova, Italy',
    category: CATEGORIES[3],
    brand: BRANDS[0],
    images: [
      {
        id: 'img-6-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzphA_qBUKAvLtDddS-1TMPtDTNoJa7dGRhNdMkvjsjzjRYT4kaWr1hTnQzp5CD6Ssdu2VxjDIVlwsrqnMxvrcQXEWUEy6iKgltLjvivLb0E12e28BDqKNrmQYnoVHfzxDbutvvCvh46FYwrLMOl-RhLoI4RsJGxt78fh48Z8MeayrX8ZtaWEMV9YV60a6wjc_uidgKYi_kaRAq6DHR6aM6zptsmytnSfcmXNj60gkRs0AQAryWyfqPA',
        alt: 'Aero Runner Sneaker black profile',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: '38', available: true },
      { id: 's-2', name: '39', available: true },
      { id: 's-3', name: '40', available: true },
      { id: 's-4', name: '41', available: true },
      { id: 's-5', name: '42', available: true }
    ],
    colors: ['Pitch Black'],
    gender: 'men',
    isNewArrival: true,
    rating: 4.8,
    reviewsCount: 31
  },
  {
    id: 'prod-7',
    title: 'Classic Leather Oxford',
    slug: 'classic-leather-oxford',
    price: 450,
    description: 'Hand-polished calfskin Oxford shoe with Goodyear welted leather sole. Features subtle brogue detailing along the toe cap for understated luxury.',
    details: [
      'Full-grain Tuscan Calfskin',
      'Goodyear welted construction',
      'Burnished toe cap finish',
      'Includes cedar wood shoe trees and polish cloth'
    ],
    materials: 'Full Grain Leather',
    origin: 'Tuscany, Italy',
    category: CATEGORIES[3],
    brand: BRANDS[3],
    images: [
      {
        id: 'img-7-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsQM7yzyZqKoHi44TN1Jy2PgU-7ppQo9iP44-lQ84R9v_OG1_AgvBnXuVgDyYIf3NS_tkN0mUA5Tw17tpjrDrDGi5_bR9F-TD0Dvvuj6RsFueP9zez6bqfb1KeWYTVcJHoyLovaifk9ZU7Jv7KPhxJkjiykFnt5vI0IfIsfon8s9t5hOGvxlPWCAdn1D54XWe91myOFDn0qJB3Y0BNuxFI96_P0Hv0XYfplpAnxfKewIj4kbrgonPFVA',
        alt: 'Classic Oxford shoe in deep mahogany brown',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: '38', available: true },
      { id: 's-2', name: '39', available: true },
      { id: 's-3', name: '40', available: true },
      { id: 's-4', name: '41', available: true },
      { id: 's-5', name: '42', available: false }
    ],
    colors: ['Deep Espresso'],
    gender: 'men',
    isBestseller: true,
    rating: 4.9,
    reviewsCount: 19
  },
  {
    id: 'prod-8',
    title: 'Minimalist Low Leather Sneaker',
    slug: 'minimalist-low-leather-sneaker',
    price: 320,
    description: 'Clean off-white leather sneaker with zero overt branding. Features supple calfskin lining and stitched Margom outsole.',
    details: [
      'Italian Off-White Calf Leather',
      'Italian Margom rubber sole',
      'Tonal cotton laces',
      'Gold foil serial number stamped inside tongue'
    ],
    materials: 'Calfskin Leather',
    origin: 'Marche, Italy',
    category: CATEGORIES[3],
    brand: BRANDS[0],
    images: [
      {
        id: 'img-8-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmtScXHMlAhsmTWcPAjwNY9hDLS2OZtJ1y2E8XEudXcj2yl3J2VNbHNzjs04VOPkHWfxx7Q2B7390NJsALuiPupzLhbO9hXiK61w-E1bXStz_tzkN6KEYf35Y8F_EcPBhluT2RBs40uaSoxrYExP5Ipk7K6n8hRctXtHx0hmIGPlO9fWyziPJ8w1F2v7tHih7mdPfjU7uIeLfi6omH-Di67o8U4SbWq6VM-MWBRKJzGrKNaYRZEx90Yg',
        alt: 'Minimalist Low Leather Sneaker off-white',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: '38', available: true },
      { id: 's-2', name: '39', available: true },
      { id: 's-3', name: '40', available: true },
      { id: 's-4', name: '41', available: true },
      { id: 's-5', name: '42', available: true }
    ],
    colors: ['Off-White'],
    gender: 'unisex',
    rating: 4.8,
    reviewsCount: 42
  },
  {
    id: 'prod-9',
    title: 'Suede Chelsea Boot',
    slug: 'suede-chelsea-boot',
    price: 410,
    originalPrice: 480,
    description: 'Refined Chelsea boot in dark waterproof suede with elasticated side goring and stacked leather heel.',
    details: [
      'Water-repellent Italian Calf Suede',
      'Twin elastic side panels for easy entry',
      'Leather outsole with rubber anti-slip island',
      'Woven pull tabs at heel'
    ],
    materials: 'Italian Suede & Leather',
    origin: 'Porto, Portugal',
    category: CATEGORIES[3],
    brand: BRANDS[1],
    images: [
      {
        id: 'img-9-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeNLmdE_4VNF9xx30i0Z3iM857O0G3QKo1XGXV-nsEeIyC-cxx5IpK1xAhODhgrxq6iEx_QXHVjSiKvjj3qmbHHtQe4dg0B4jsS4luT8jZXF5y4Re3RZpl_ciKKuiEGU_O4kxCT6hKtsD9cuEG1fhLwywCTmFEPHqJdkUrRMlXax4Hz8Cx_Wkrr55FDHifUBad5X0XLX7ffyx2DwXuT2bLEsNk-jRqiaSSZlfWRMkLDM_1IK3QRvh-KQ',
        alt: 'Suede Chelsea Boot dark suede',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: '38', available: false },
      { id: 's-2', name: '39', available: true },
      { id: 's-3', name: '40', available: true },
      { id: 's-4', name: '41', available: true },
      { id: 's-5', name: '42', available: true }
    ],
    colors: ['Chocolate Suede'],
    gender: 'men',
    isBestseller: true,
    isSale: true,
    rating: 4.9,
    reviewsCount: 27
  },
  {
    id: 'prod-10',
    title: 'Nomad Leather Weekender Duffle',
    slug: 'nomad-leather-weekender-duffle',
    price: 1250,
    description: 'Spacious leather travel holdall constructed from full-grain matte black calf hide with waterproof nylon lining and detachable shoulder strap.',
    details: [
      'Full-grain Italian Calfskin Leather',
      'Water-resistant interior lining with laptop divider',
      'Gunmetal hardware & Swiss Raccagni zips',
      'Meets international airline carry-on dimensions'
    ],
    materials: '100% Calfskin Leather',
    origin: 'Florence, Italy',
    category: CATEGORIES[4],
    brand: BRANDS[0],
    images: [
      {
        id: 'img-10-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr7d1v4SbLMusEkGjj3EFbe47mpsS98Fi-1jbro0W82tJsDBmBZrQaZSYTA0nDeBZGPVhQgEuKslg4OZbDjMJCMsjJKYg1-yJ0F9jzsaR32ZDY7WmGaLwV3k8jcc4rN31kKMS0hCBIDkYYia3T6NlZj0DEhog5ZWtxDfT_pC3t2CCLlWwHPDXDG0yoZ4LLt5whUNfs5AjMABhBqkl9J1uwyyel7o_bNlYV0jnNXFbxXdjtGwRZhjTwnA',
        alt: 'Nomad Leather Weekender Bag',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: 'One Size', available: true }
    ],
    colors: ['Onyx Black'],
    gender: 'unisex',
    isBestseller: true,
    featured: true,
    rating: 5.0,
    reviewsCount: 15
  },
  {
    id: 'prod-11',
    title: 'Silk Tailored Concealed Shirt',
    slug: 'silk-tailored-concealed-shirt',
    price: 450,
    description: 'Architectural silk shirt with hidden button placket, sharp collar, and extended cuffs.',
    details: [
      '100% Silk Twill',
      'Concealed mother-of-pearl buttons',
      'Curved hem for untucked or tucked styling'
    ],
    materials: '100% Silk',
    origin: 'Made in France',
    category: CATEGORIES[1],
    brand: BRANDS[1],
    images: [
      {
        id: 'img-11-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC4tMfJOBOSF4bpSLK05xUWIix8IYqIsfEXYW8bqEveM-M3t4EzOlBwd4SX_oreOhp4jDnDq-VtzR0Iwpb0pqm2i9k_xFGW1eGkoM42YXFFBs0hPxBo_ToJOQw6dzTj-FhsZ4R3VotZDhgzYxxgA988SbUbNovv5pnQWJ4eg6-BxHJVziYC4FiUpGw9lUeOQD0uh24Rw8r0MaSP7cyCqqqDxSHX5rlV5w69xmhe5n0GbXxcs8WLDSaqg',
        alt: 'Silk Tailored Shirt front hanging',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: 'S', available: true },
      { id: 's-2', name: 'M', available: true },
      { id: 's-3', name: 'L', available: true }
    ],
    colors: ['Pitch Black'],
    gender: 'women',
    rating: 4.7,
    reviewsCount: 9
  },
  {
    id: 'prod-12',
    title: 'Structured Leather Tote',
    slug: 'structured-leather-tote',
    price: 980,
    description: 'Clean-cut leather tote bag with sturdy handles, magnet closure, and detachable interior zipper pouch.',
    details: [
      'Structured Italian Leather',
      'Suede lined interior',
      'Includes zipper leather clutch attachment'
    ],
    materials: '100% Calf Leather',
    origin: 'Florence, Italy',
    category: CATEGORIES[4],
    brand: BRANDS[0],
    images: [
      {
        id: 'img-12-1',
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvdAp0yRVKb4_FzqLtR2bhvMrjONENIjDi8dOoLU02G8C93miQIsTKkuUaWw9GUV7FROgoauboF-V04jadPROEkOLnQ1iH9j_UFZUxkL400FS7ndWhIKypgFZqfMREiIM2DSc2OalPry-h9Ks__RsYmc0AtLyZzIZiCNXSL9sGGAxKsnbDVbdb5ouprGd15pVsPy2Io7ZtvxGHgjkswg5wllIbzYxKJ4WHdPGBRAxBucnVo6EYrJtyng',
        alt: 'Structured Leather Tote detail',
        isMain: true
      }
    ],
    sizes: [
      { id: 's-1', name: 'One Size', available: true }
    ],
    colors: ['Obsidian Black'],
    gender: 'women',
    rating: 4.9,
    reviewsCount: 11
  }
];
