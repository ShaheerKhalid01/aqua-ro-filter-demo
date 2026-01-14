// app/components/ProductCard.js
import Image from 'next/image';
import Link from 'next/link';
import { FiStar, FiHeart } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-full max-w-sm mx-auto">
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full m-2 z-10">
          -{discount}%
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-48 w-full bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 rounded-full text-xs font-medium">
          QUALITY CONTROL APPROVED
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2 h-14">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mb-2">{product.description}</p>
        
        {/* Star Rating */}
        <div className="flex items-center mb-3">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} className="w-4 h-4 text-yellow-400 fill-current" />
          ))}
          <span className="text-xs text-gray-500 ml-1">(24)</span>
        </div>

        {/* Price */}
        <div className="flex items-center">
          <span className="text-gray-900 font-bold text-xl">Rs. {product.price.toLocaleString()}</span>
          {product.originalPrice > product.price && (
            <>
              <span className="text-gray-400 line-through text-sm ml-2">Rs. {product.originalPrice.toLocaleString()}</span>
              <span className="text-green-600 text-sm font-medium ml-2">Save Rs. {(product.originalPrice - product.price).toLocaleString()}</span>
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex space-x-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex-1 text-center">
            Add to Cart
          </button>
          <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition-colors">
            <span className="sr-only">Add to Wishlist</span>
            <FiHeart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}