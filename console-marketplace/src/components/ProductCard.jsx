import { ShoppingCart, Package } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <div className="card">
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.featured && (
          <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-900">
          {product.condition}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 flex-1">
            {product.name}
          </h3>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Package className="h-4 w-4" />
            <span>{product.stock} in stock</span>
          </div>
          <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
            {product.category}
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <div className="text-2xl font-bold text-primary">
              ${product.price}
            </div>
          </div>
          <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <ShoppingCart className="h-4 w-4" />
            <span>Inquire</span>
          </button>
        </div>
      </div>
    </div>
  );
}
