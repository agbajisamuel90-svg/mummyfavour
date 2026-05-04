import { Link } from 'react-router';
import { Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 bg-gray-100">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105" 
        />
        {product.isNewArrival && (
          <div className="absolute top-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A] rounded-full shadow-sm">
            New
          </div>
        )}
      </div>
      <h3 className="font-serif text-sm sm:text-lg text-[#1E3A8A] font-semibold mb-0.5 sm:mb-1 truncate">{product.name}</h3>
      <p className="text-xs sm:text-base text-[#D63384] font-medium">{product.currency}{product.price.toLocaleString()}</p>
    </Link>
  );
}
