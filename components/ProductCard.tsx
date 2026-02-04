import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Sun, Droplets } from 'lucide-react';
import { Product, PlantType } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group bg-earth-clay rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-earth-stone/50 relative">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {product.features.includes('Pet-friendly') && (
           <span className="bg-plant-tint text-plant-dark text-xs font-semibold px-2 py-1 rounded-full">Pet Friendly</span>
        )}
        {product.features.includes('Exotic') && (
           <span className="bg-floral-lavender/30 text-earth-brown text-xs font-semibold px-2 py-1 rounded-full">Exotic</span>
        )}
      </div>

      {/* Wishlist Button */}
      <button 
        onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-earth-stone hover:text-floral-coral transition-colors shadow-sm"
      >
        <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current text-floral-coral' : ''}`} />
      </button>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="block relative h-64 overflow-hidden bg-gray-100">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center bg-gradient-to-t from-black/50 to-transparent">
          <button 
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full bg-plant-primary text-white font-semibold py-2 rounded-lg hover:bg-plant-dark transition-colors shadow-lg flex items-center justify-center gap-2"
          >
            <ShoppingBag className="h-4 w-4" /> Add to Cart
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="text-xs text-floral-coral font-bold uppercase tracking-wide">{product.category}</div>
          <div className="flex items-center gap-1 text-xs text-earth-brown/70">
             <span className="text-floral-yellow">★</span> {product.rating}
          </div>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif font-bold text-lg text-earth-brown mb-1 hover:text-plant-primary transition-colors truncate">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-3 text-xs text-earth-brown/70 mb-3">
           {product.category !== PlantType.Pots && product.category !== PlantType.Tools && (
             <>
               <span className="flex items-center gap-1"><Sun className="h-3 w-3" /> {product.care.sunlight}</span>
               <span className="flex items-center gap-1"><Droplets className="h-3 w-3" /> {product.care.water}</span>
             </>
           )}
        </div>
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg text-plant-primary">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;