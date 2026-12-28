import rawProducts from './products.json';

// Normalize relative paths and assign guaranteed unique IDs without breaking raw JSON
function normalizeImage(src) {
  if (!src) return '/pandit-ji-mart-logo.png';
  const cleaned = src.replace(/^\.\//, '/').replace(/\/+/g, '/');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

function inferCategory(name = '', index = 0) {
  if (name.includes('थाली') || index < 9) return 'पूजा थाली';
  if (name.includes('हवन') || name.includes('समृद्धि') || name.includes('कपूर') || name.includes('घी')) return 'हवन सामग्री';
  if (name.includes('अगरबत्ती') || name.includes('धूप') || name.includes('दीपक') || name.includes('रुई')) return 'दीप व धूप';
  if (name.includes('कलश') || name.includes('नारियल') || name.includes('जल') || name.includes('गंगाजल') || name.includes('तांब')) return 'कलश व जल';
  return 'पूजा सामग्री';
}

export const CATEGORIES = [
  'सभी',
  'पूजा थाली',
  'पूजा सामग्री',
  'हवन सामग्री',
  'दीप व धूप',
  'कलश व जल',
];

export const KNOWN_EXISTING_IMAGES = new Set([
  '/images/agarbatti.jpg',
  '/images/baidyanath.jpg',
  '/images/bhimashankar.jpg',
  '/images/ganeshpoojathali.jpg',
  '/images/ganeshpuja.jpg',
  '/images/grahpraveshthali.jpeg',
  '/images/grishneshwar.jpg',
  '/images/havan.jpg',
  '/images/hawansamgrithali.jpg',
  '/images/kaal-sarp-dosh-nivaran.jpeg',
  '/images/kashi.jpg',
  '/images/kedarnath.jpg',
  '/images/laxmi-thali.jpg',
  '/images/laxmi.jpg',
  '/images/mahakaleshwar.jpg',
  '/images/mallikarjun.jpg',
  '/images/nageshwar.jpg',
  '/images/navagrahashantipuja.jpg',
  '/images/navgrahsantipoojathali.jpeg',
  '/images/omkareshwar.jpg',
  '/images/rameshwaram.jpg',
  '/images/santangopalthali.jpg',
  '/images/satyanarayanthali.jpg',
  '/images/sindoor.jpg',
  '/images/somnath.jpg',
  '/images/stayanarayanpooja.jpg',
  '/images/tryambakeshwar.jpg',
  '/images/vivah.jpg',
  '/images/vivahthali.jpg',
]);

export const catalog = rawProducts.map((item, idx) => {
  const normalizedImg = normalizeImage(item.image);
  const category = item.category || inferCategory(item.name, idx);
  const isThali = category === 'पूजा थाली';
  const hasRealImage = KNOWN_EXISTING_IMAGES.has(normalizedImg);

  return {
    ...item,
    id: idx + 1, // Guaranteed unique sequential ID across the whole app
    name: (item.name || '').trim(),
    price: Number(item.price) || 0,
    mrp: Math.round((Number(item.price) || 0) * 1.18),
    image: hasRealImage ? normalizedImg : '/pandit-ji-mart-logo.png',
    hasRealImage,
    category,
    isThali,
    rating: (4.6 + ((idx * 7) % 5) * 0.1).toFixed(1),
    reviews: 28 + ((idx * 17) % 140),
    description:
      item.description ||
      `${(item.name || '').trim()} — Pandit Ji Mart की 100% शुद्ध एवं प्रमाणित पूजा सामग्री, वैदिक मानकों के अनुसार तैयार।`,
    usage:
      item.usage ||
      'गृह पूजा, त्योहार, हवन एवं सभी मांगलिक अवसरों पर उपयोग के लिए उत्तम।',
  };
});

export function getProductById(id) {
  return catalog.find((p) => p.id === Number(id)) || null;
}

export const featuredThalis = catalog.filter((p) => p.isThali);
