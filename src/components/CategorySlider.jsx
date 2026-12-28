import { Link } from 'react-router-dom';

const categories = [
  { name: 'गणेश पूजन', image: '/images/ganeshpuja.jpg', link: '/products?category=पूजा थाली' },
  { name: 'लक्ष्मी पूजन', image: '/images/laxmi.jpg', link: '/products?category=पूजा थाली' },
  { name: 'नवग्रह शांति', image: '/images/navagrahashantipuja.jpg', link: '/products?category=पूजा थाली' },
  { name: 'सत्यनारायण कथा', image: '/images/stayanarayanpooja.jpg', link: '/products?category=पूजा थाली' },
  { name: 'विवाह पूजन', image: '/images/vivah.jpg', link: '/products?category=पूजा थाली' },
  { name: 'हवन सामग्री', image: '/images/havan.jpg', link: '/products?category=हवन सामग्री' },
];

export default function CategorySlider() {
  return (
    <section className="px-3 sm:px-6 py-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg sm:text-xl font-extrabold text-[#1E2952]">
          🌼 पूजा कैटेगरी
        </h2>
        <Link
          to="/products"
          className="text-xs font-bold text-[#7C1D1D] hover:underline"
        >
          सभी देखें →
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto scrollbar-hide snap-x pb-2 pt-1">
        {categories.map((cat, idx) => (
          <Link
            key={idx}
            to={cat.link}
            className="snap-start flex flex-col items-center shrink-0 w-[92px] sm:w-[116px] tile-3d group"
          >
            <div className="w-[82px] h-[82px] sm:w-[100px] sm:h-[100px] rounded-2xl overflow-hidden shadow-md border-2 border-[#D49B27]/45 bg-white group-hover:border-[#7C1D1D] transition">
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <span className="mt-1.5 text-[11px] sm:text-xs font-semibold text-[#1E2952] text-center leading-tight line-clamp-2">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
