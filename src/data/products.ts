export type Product = {
  slug: string
  name: string
  description: string
  overview: string
  image: string
  gallery: string[]
  forms: string[]
  packaging: string[]
  seasonality: string
  originNotes: string
}

export type Category = {
  slug: 'spices' | 'fruits' | 'vegetables' | 'grains' | 'flowers'
  name: string
  shortName: string
  eyebrow: string
  title: string
  description: string
  image: string
  products: Product[]
  considerations: string[]
}

const images = {
  spices:
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=85',
  fruits:
    'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=85',
  grains:
    'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=85',
  flowers:
    'https://images.pexels.com/photos/36778679/pexels-photo-36778679.jpeg?auto=format&fit=crop&w=1200&q=85',
}

const spiceImages = [
  images.spices,
  'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1599909533730-0f28ff6ab483?auto=format&fit=crop&w=800&q=80',
]

const fruitImages = [
  images.fruits,
  'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80',
]

const grainImages = [
  images.grains,
  'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=800&q=80',
]

const flowerImages = [
  images.flowers,
  'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80',
]

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function rotateGallery(pool: string[], index: number): string[] {
  const start = index % pool.length
  return [...pool.slice(start), ...pool.slice(0, start)]
}

type RawProduct = {
  name: string
  description: string
  overview: string
  image?: string
  gallery?: string[]
  forms: string[]
  packaging: string[]
  seasonality: string
  originNotes: string
}

export function assetUrl(path: string): string {
  if (!path.startsWith('/')) return path
  const base = import.meta.env?.BASE_URL ?? '/'
  return `${base}${path.slice(1)}`
}

function buildProducts(pool: string[], items: RawProduct[]): Product[] {
  return items.map((item, index) => {
    const fallbackGallery = rotateGallery(pool, index)
    const rawGallery = item.gallery && item.gallery.length > 0 ? item.gallery : fallbackGallery
    const gallery = rawGallery.map(assetUrl)
    return {
      slug: slugify(item.name),
      name: item.name,
      description: item.description,
      overview: item.overview,
      image: item.image ? assetUrl(item.image) : gallery[0],
      gallery,
      forms: item.forms,
      packaging: item.packaging,
      seasonality: item.seasonality,
      originNotes: item.originNotes,
    }
  })
}

export const categories: Category[] = [
  {
    slug: 'spices',
    name: 'Spices & Cereals',
    shortName: 'Spices',
    eyebrow: 'Ingredient sourcing',
    title: 'Spices for Global Food and Ingredient Markets',
    description:
      'Explore our spices portfolio for food manufacturers, distributors, wholesalers, and agricultural commodity buyers.',
    image: images.spices,
    products: buildProducts(spiceImages, [
      {
        name: 'Turmeric',
        description:
          'A versatile spice for ingredient and food manufacturing requirements.',
        overview:
          'Turmeric is sourced in whole finger, bulb, and ground forms to suit food processing, seasoning blends, and wholesale trade. Specifications such as curcumin percentage, moisture level, and polishing are aligned per buyer requirement.',
        image: '/images/spices/turmeric/turmeric-main.jpg',
        gallery: [
          '/images/spices/turmeric/turmeric-main.jpg',
          '/images/spices/turmeric/turmeric1.jpg',
          '/images/spices/turmeric/turmeric2.jpg',
          '/images/spices/turmeric/turmeric3.jpg',
        ],
        forms: ['Whole Fingers', 'Polished / Unpolished', 'Bulbs', 'Ground Powder'],
        packaging: ['25 kg / 50 kg PP Bags', 'Jute Bags', 'Multi-wall Paper Bags', 'Custom Bulk Liners'],
        seasonality: 'Main harvest February – May; available year-round via cured stock',
        originNotes: 'Sourced from established spice-producing belts; lab parameters coordinated per order.',
      },
      {
        name: 'Cumin Seeds',
        description:
          'Whole seed sourcing aligned to buyer preference and grade needs.',
        overview:
          'Cumin seeds are coordinated for wholesale food distributors, spice packers, and ingredient processors. Purity levels (98% to 99.5% machine cleaned or Sortex cleaned) and volatile oil requirements are confirmed per enquiry.',
        image: '/images/spices/cumin-seeds/cumin-main.jpg',
        gallery: [
          '/images/spices/cumin-seeds/cumin-main.jpg',
          '/images/spices/cumin-seeds/cumin1.png',
          '/images/spices/cumin-seeds/cumin2.jpg',
        ],
        forms: ['Whole Seeds (Sortex / Machine Cleaned)', 'Roasted Cumin', 'Ground Cumin'],
        packaging: ['25 kg / 50 kg PP Bags', '25 kg Jute Bags', 'Paper Bags with Inner Liner'],
        seasonality: 'Peak harvest February – April; year-round availability',
        originNotes: 'Purity, moisture, and foreign-matter tolerances confirmed against destination rules.',
      },
      {
        name: 'Coriander Seeds',
        description:
          'Aromatic whole coriander for trade and wholesale enquiries.',
        overview:
          'Coriander seeds are sourced for spice blending, pickling, culinary manufacturing, and extraction. Options span green bold grades to split halves and finely milled powder.',
        image: '/images/spices/coriander-seeds/coriander-main.jpg',
        gallery: [
          '/images/spices/coriander-seeds/coriander-main.jpg',
          '/images/spices/coriander-seeds/coriander1.jpg',
          '/images/spices/coriander-seeds/coriander2.png',
        ],
        forms: ['Whole Seeds', 'Split Seeds', 'Crushed', 'Ground Powder'],
        packaging: ['25 kg / 40 kg PP Bags', 'Jute Sacks', 'Moisture-barrier Kraft Bags'],
        seasonality: 'Harvested February – April; supplied year-round',
        originNotes: 'Graded by color, split content, and purity as requested by the buyer.',
      },
      {
        name: 'Red Chilli',
        description:
          'Chilli options can be discussed according to form and heat requirements.',
        overview:
          'Dried red chillies are coordinated across a wide spectrum of Scoville heat units (SHU) and ASTA color values. Both stemmed and stemless whole chillies, crushed flakes, and fine powders can be discussed.',
        image: '/images/spices/red-chilli/red-chilli-main.jpg',
        gallery: [
          '/images/spices/red-chilli/red-chilli-main.jpg',
          '/images/spices/red-chilli/rchilli1.jpg',
          '/images/spices/red-chilli/rchilli2.jpg',
          '/images/spices/red-chilli/rchilli3.jpg',
        ],
        forms: ['Whole With Stem', 'Whole Stemless', 'Crushed Flakes', 'Chilli Powder'],
        packaging: ['10 kg / 25 kg Cartons', 'Compressed Jute / PP Bales', 'Vacuum-sealed Inner Bags'],
        seasonality: 'Harvest November – March; cold-storage stock available year-round',
        originNotes: 'Aflatoxin, Sudan-dye free testing, moisture, and heat levels verified per shipment.',
      },
      {
        name: 'Mustard Seeds',
        description:
          'Product and packaging requirements reviewed with each buyer.',
        overview:
          'Mustard seeds are available across brown, black, and yellow varieties for condiment production, oil pressing, pickling, and spice tempering.',
        image: '/images/spices/mustard-seeds/mustard-main.jpg',
        gallery: [
          '/images/spices/mustard-seeds/mustard-main.jpg',
          '/images/spices/mustard-seeds/mustard1.png',
          '/images/spices/mustard-seeds/mustard2.png',
        ],
        forms: ['Whole Seeds', 'Split / Hulled', 'Ground Mustard Flour'],
        packaging: ['25 kg / 50 kg PP Bags', 'Jute Sacks', '1 MT Jumbo Bags'],
        seasonality: 'Harvest February – April; supplied year-round',
        originNotes: 'Oil content, purity, and moisture specifications confirmed per contract.',
      },
      {
        name: 'Fenugreek Seeds',
        description:
          'For food, ingredient, and commodity trade discussions.',
        overview:
          'Golden-amber fenugreek seeds (methi) offer a characteristic maple-like bitterness widely utilized in curry powders, pickles, spice blends, and nutritional ingredients.',
        image: '/images/spices/fenugreek-seeds/faq-main.jpg',
        gallery: [
          '/images/spices/fenugreek-seeds/faq-main.jpg',
          '/images/spices/fenugreek-seeds/faq1.jpg',
          '/images/spices/fenugreek-seeds/faq2.jpg',
        ],
        forms: ['Whole Seeds', 'Split / Crushed', 'Ground Powder'],
        packaging: ['25 kg / 50 kg PP Bags', 'Jute Bags', 'Kraft Multi-wall Bags'],
        seasonality: 'Harvest March – May; year-round availability',
        originNotes: 'Moisture and purity parameters checked prior to dispatch.',
      },
      {
        name: 'Chia Seeds',
        description:
          'Cleaned black and white chia seeds for food manufacturing and wholesale trade.',
        overview:
          'Nutrient-rich chia seeds sourced for bakery, beverage, cereal, and health-food applications. Purity levels (99.5%+ Sortex cleaned), moisture, and bulk packaging formats are aligned to buyer specifications.',
        image: '/images/spices/chia-seeds/chia-main.jpg',
        gallery: [
          '/images/spices/chia-seeds/chia-main.jpg',
          '/images/spices/chia-seeds/chia1.jpg',
          '/images/spices/chia-seeds/chia2.jpg',
        ],
        forms: ['Whole Cleaned Seeds (Black / White)', 'Milled Chia Flour (on request)'],
        packaging: ['25 kg Multi-wall Paper Bags', '25 kg / 50 kg PP Bags', '1 MT Jumbo Bags'],
        seasonality: 'Available year-round subject to harvest lot',
        originNotes: 'Cleaned for purity and tested for moisture and food-safety parameters per destination.',
      },
    ]),
    considerations: [
      'Product grade and intended application',
      'Moisture, purity, colour, and foreign-matter parameters where applicable',
      'Whole, ground, or other requested form',
      'Packaging preference and target quantity',
      'Destination-market documentation requirements',
    ],
  },
  {
    slug: 'fruits',
    name: 'Fresh Fruits',
    shortName: 'Fruits',
    eyebrow: 'Fresh produce sourcing',
    title: 'Fresh Fruits for International Markets',
    description:
      'Discover fruit sourcing opportunities designed around buyer preferences, seasonal availability, and destination-market requirements.',
    image: images.fruits,
    products: buildProducts(fruitImages, [
      {
        name: 'Guava',
        description:
          'Commercial guava enquiries reviewed with variety, crispness, and transit handling in mind.',
        overview:
          'Fresh guavas are harvested at mature export stage and individually foam-netted in ventilated cartons to preserve crisp texture, aroma, and skin quality through air or sea transit.',
        image: '/images/fruits/guava/guava-main.png',
        gallery: [
          '/images/fruits/guava/guava-main.png',
          '/images/fruits/guava/vnr-guava.png',
          '/images/fruits/guava/pink-taiwan.png',
          '/images/fruits/guava/thai-white.png',
        ],
        forms: ['Fresh Whole Fruit (Grade A)', 'Foam-Netted Export Packs'],
        packaging: ['3 kg / 4 kg / 5 kg Ventilated CFB Cartons', 'Individual Foam Netting & Cushion Pads'],
        seasonality: 'Available nearly year-round; peak flushes August – March',
        originNotes: 'Sorted for blemish-free skin and packed under temperature-controlled protocols.',
      },
      {
        name: 'Passion Fruit Juice',
        description:
          'Concentrated and single-strength passion fruit juice sourced for beverage, food, and wholesale enquiries.',
        overview:
          'Passion fruit juice is coordinated for beverage manufacturers, food processors, culinary ingredient buyers, and wholesale distributors. Brix levels, acidity, pulp content, and aseptic or frozen packaging options are aligned to buyer specifications.',
        image: '/images/fruits/passion-fruit-juice/pf-main.png',
        gallery: [
          '/images/fruits/passion-fruit-juice/pf-main.png',
          '/images/fruits/passion-fruit-juice/pf1.jpg',
          '/images/fruits/passion-fruit-juice/pf2.jpg',
        ],
        forms: ['Single-Strength Juice', 'Juice Concentrate', 'Pulp / Puree (Seedless or With Seeds)'],
        packaging: ['Aseptic Bag-in-Drum (200 kg+)', 'Frozen HDPE Jerrycans / Drums', 'Food-Grade Bulk Totes'],
        seasonality: 'Available subject to seasonal harvest cycles and processed stock',
        originNotes: 'Brix, acidity, pasteurization, and cold-chain or aseptic shipment requirements confirmed per order.',
      },
    ]),
    considerations: [
      'Seasonal sourcing and expected shipment window',
      'Fruit variety, sizing, grading, and appearance preferences',
      'Packaging, storage, and handling requirements',
      'Quantity and delivery planning',
      'Applicable phytosanitary and destination-market requirements',
    ],
  },
  {
    slug: 'vegetables',
    name: 'Vegetables',
    shortName: 'Vegetables',
    eyebrow: 'Fresh produce sourcing',
    title: 'Fresh Vegetables for Global Markets',
    description:
      'Explore fresh vegetable sourcing opportunities tailored for wholesale distributors, retailers, and international produce buyers.',
    image: assetUrl('/images/vegetables/vegetables-main.jpg'),
    products: buildProducts(grainImages, [
      {
        name: 'Cucumber',
        description:
          'Fresh crisp cucumbers graded for size, skin uniformity, and cold-chain export.',
        overview:
          'Fresh cucumbers are sourced from open-field and protected greenhouse farms, sorted by length, straightness, and firm crunch for retail packing and wholesale produce markets.',
        image: '/images/vegetables/cucumber/cucumber-main.jpg',
        gallery: [
          '/images/vegetables/cucumber/cucumber-main.jpg',
          '/images/vegetables/cucumber/english-cucumber.png',
          '/images/vegetables/cucumber/field-cucumber.jpg',
          '/images/vegetables/cucumber/gherkin-cucumber.jpg',
        ],
        forms: ['Fresh Whole Cucumbers (Grade A)', 'Individual Film-Wrapped (on request)'],
        packaging: ['5 kg / 10 kg Ventilated CFB Cartons', 'Plastic Produce Crates'],
        seasonality: 'Year-round availability across polyhouse and seasonal field harvests',
        originNotes: 'Pre-cooled and transported under chilled reefer or air cargo conditions.',
      },
      {
        name: 'Capsicum',
        description:
          'Green and colored bell peppers sorted for wall thickness, gloss, and freshness.',
        overview:
          'Fresh capsicums (bell peppers) are harvested at crisp maturity from protected polyhouse and open-field cultivation, graded by fruit weight and uniform color.',
        image: '/images/vegetables/capsicum/capsicum-main.jpg',
        gallery: [
          '/images/vegetables/capsicum/capsicum-main.jpg',
          '/images/vegetables/capsicum/green-capsicum.jpg',
          '/images/vegetables/capsicum/colored-capsicum.jpg',
        ],
        forms: ['Fresh Whole Bell Peppers (Green / Red / Yellow)'],
        packaging: ['4 kg / 5 kg Ventilated CFB Cartons', '10 kg Wholesale Boxes'],
        seasonality: 'Available year-round via protected cultivation (peak Oct – Apr)',
        originNotes: 'Sorted for blemish-free skin and packed at controlled temperature (7°C–10°C).',
      },
      {
        name: 'Chilly',
        description:
          'Fresh green chillies coordinated around pungency, pod length, and air/sea transit.',
        overview:
          'Fresh farm-picked chillies are graded for straightness, bright green gloss, and heat level, packed in ventilated cartons for rapid air or refrigerated sea freight.',
        image: '/images/vegetables/chilly/chilly-main.png',
        gallery: [
          '/images/vegetables/chilly/chilly-main.png',
          '/images/vegetables/chilly/g4-chilly.jpg',
          '/images/vegetables/chilly/teja-chilly.png',
          '/images/vegetables/chilly/bhavnagri-chilly.jpg',
        ],
        forms: ['Fresh Whole Green Chilly (With Stem)'],
        packaging: ['3 kg / 4 kg / 5 kg Perforated CFB Cartons', '10 kg Mesh / Carton Packs'],
        seasonality: 'Available year-round across regional harvest belts',
        originNotes: 'Sorted to remove damaged pods; phytosanitary and residue compliance arranged per destination.',
      },
      {
        name: 'Onion',
        description:
          'Cured export onions graded by bulb diameter, color, and tight dry outer skins.',
        overview:
          'Fresh red, pink, and white onions are properly cured post-harvest to ensure tight outer skins, low moisture risk, and reliable shelf life during sea container and land transit.',
        image: '/images/vegetables/onion/onion-main.png',
        gallery: [
          '/images/vegetables/onion/onion-main.png',
          '/images/vegetables/onion/red-onion.jpg',
          '/images/vegetables/onion/pink-onion.png',
          '/images/vegetables/onion/storage-onion.png',
        ],
        forms: ['Fresh Cured Whole Bulbs (Small / Medium / Bold)'],
        packaging: ['5 kg / 10 kg / 20 kg / 25 kg Red Leno Mesh Bags', '50 kg Jute Bags'],
        seasonality: 'Kharif, Late Kharif, and Rabi crops enabling year-round supply',
        originNotes: 'Subject to export regulations, bulb calibration, and ventilated/reefer container loading.',
      },
    ]),
    considerations: [
      'Vegetable variety, size calibration, and freshness grade',
      'Seasonal harvest availability and transit window',
      'Ventilated carton, mesh bag, and cold-chain packaging preferences',
      'Quantity, delivery terms, and air or sea freight planning',
      'Applicable phytosanitary and destination-market requirements',
    ],
  },
  {
    slug: 'flowers',
    name: 'Flowers',
    shortName: 'Flowers',
    eyebrow: 'Floral sourcing',
    title: 'Flowers for Commercial and International Markets',
    description:
      'Explore floral sourcing opportunities for wholesalers, distributors, floral businesses, and other commercial buyers.',
    image: images.flowers,
    products: buildProducts(flowerImages, [
      {
        name: 'Fresh Roses',
        description:
          'Floral sourcing discussions based on variety, stem length, and timing.',
        overview:
          'Greenhouse-grown cut roses are coordinated by stem length (40 cm to 70+ cm), bud head size, color assortment, and vase-life pre-cooling for wholesale florists and event distributors.',
        image: '/images/flowers/dutch_rose/dutch_rose1.png',
        gallery: [
          '/images/flowers/dutch_rose/dutch_rose1.png',
          '/images/flowers/dutch_rose/dutch_rose3.png',
          '/images/flowers/dutch_rose/dutch_rose4.png',
          '/images/flowers/dutch_rose/dutch_rose2.png',
        ],
        forms: ['Fresh Cut Stems (20 stems per bunch)', 'Dry-Packed Air Freight Boxes'],
        packaging: ['Corrugated Sleeved Floral Cartons', 'Hydration Wraps & Ice Gel Packs'],
        seasonality: 'Year-round greenhouse supply; peak demand Nov – Feb & May',
        originNotes: 'Pre-cooled at 2°C–4°C prior to air cargo dispatch; phytosanitary certificates included.',
      },
    ]),
    considerations: [
      'Freshness, variety, and appearance requirements',
      'Stem length or grading considerations where applicable',
      'Packaging and handling preferences',
      'Seasonal sourcing and shipment planning',
      'Applicable phytosanitary and destination-market requirements',
    ],
  },
]

export const categoryBySlug = (slug?: string) =>
  categories.find((category) => category.slug === slug)

export const productBySlug = (categorySlug?: string, productSlug?: string) => {
  const category = categoryBySlug(categorySlug)
  if (!category || !productSlug) return undefined
  const product = category.products.find((item) => item.slug === productSlug)
  if (!product) return undefined
  return { category, product }
}
