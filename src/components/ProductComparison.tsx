import React, { useState } from 'react';
import { products } from '../data/products';
import { Route } from '../types';

interface ProductComparisonProps {
  navigate: (route: Route) => void;
}

const ProductComparison: React.FC<ProductComparisonProps> = ({ navigate }) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleProduct = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const selectedProducts = selectedIds.map(id => products.find(p => p.id === id)).filter(Boolean) as typeof products;

  if (selectedIds.length < 2) {
    return (
      <div className="mt-12 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white font-serif mb-2">Compare Products</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Select up to 3 products to compare side-by-side
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
          {products.slice(0, 12).map(product => (
            <button
              key={product.id}
              onClick={() => toggleProduct(product.id)}
              className={`p-3 rounded-xl border-2 transition-all text-left ${
                selectedIds.includes(product.id)
                  ? 'border-[#8B6F47] bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="aspect-square bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden mb-2">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs font-semibold text-gray-900 dark:text-white line-clamp-2">{product.name}</p>
              <p className="text-sm font-bold text-[#8B6F47] mt-1">₹{product.price.toLocaleString('en-IN')}</p>
            </button>
          ))}
        </div>

        {selectedIds.length > 0 && selectedIds.length < 2 && (
          <p className="text-sm text-gray-500 text-center">
            Select {2 - selectedIds.length} more product{2 - selectedIds.length !== 1 ? 's' : ''} to compare
          </p>
        )}
      </div>
    );
  }

  // Get all unique spec keys
  const allSpecKeys = new Set<string>();
  selectedProducts.forEach(p => {
    if (p.specifications) Object.keys(p.specifications).forEach(k => allSpecKeys.add(k));
  });

  return (
    <div className="mt-12 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white font-serif">Product Comparison</h3>
        <button
          onClick={() => setSelectedIds([])}
          className="text-sm text-[#8B6F47] hover:underline font-semibold"
        >
          Clear Comparison
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left p-3 text-sm font-semibold text-gray-700 dark:text-gray-300 w-32">Feature</th>
              {selectedProducts.map(product => (
                <th key={product.id} className="p-3 text-center min-w-[200px]">
                  <div className="aspect-square bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden mb-2 mx-auto max-w-[120px]">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{product.name}</p>
                  <p className="text-lg font-bold text-[#8B6F47] mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <td className="p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Brand</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-3 text-center text-sm text-gray-900 dark:text-white">{p.brand}</td>
              ))}
            </tr>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <td className="p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Rating</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-3 text-center text-sm text-gray-900 dark:text-white">
                  <span className="text-[#8B6F47]">{'★'.repeat(Math.floor(p.rating))}</span> {p.rating}
                </td>
              ))}
            </tr>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <td className="p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Reviews</td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-3 text-center text-sm text-gray-900 dark:text-white">{p.reviews}</td>
              ))}
            </tr>
            {Array.from(allSpecKeys).map(key => (
              <tr key={key} className="border-b border-gray-100 dark:border-gray-700">
                <td className="p-3 text-sm font-semibold text-gray-700 dark:text-gray-300">{key}</td>
                {selectedProducts.map(p => (
                  <td key={p.id} className="p-3 text-center text-sm text-gray-900 dark:text-white">
                    {p.specifications?.[key] || '—'}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-3"></td>
              {selectedProducts.map(p => (
                <td key={p.id} className="p-3 text-center">
                  <button
                    onClick={() => navigate({ page: 'product', id: p.id })}
                    className="bg-[#8B6F47] hover:bg-[#6B5437] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                  >
                    View Details
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductComparison;
