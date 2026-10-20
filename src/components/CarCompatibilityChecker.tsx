import React, { useState } from 'react';
import { products } from '../data/products';
import { Route } from '../types';

interface CarCompatibilityCheckerProps {
  navigate: (route: Route) => void;
}

const carData: Record<string, string[]> = {
  'Maruti Suzuki': ['Swift', 'Baleno', 'Dzire', 'Brezza', 'Ertiga', 'Alto', 'WagonR', 'Ciaz'],
  'Hyundai': ['i20', 'Creta', 'Verna', 'Venue', 'i10', 'Aura', 'Tucson', 'Alcazar'],
  'Tata': ['Nexon', 'Punch', 'Harrier', 'Safari', 'Altroz', 'Tiago', 'Tigor', 'Nexon EV'],
  'Mahindra': ['XUV300', 'XUV500', 'XUV700', 'Thar', 'Scorpio', 'Bolero', 'Marazzo'],
  'Honda': ['City', 'Amaze', 'Jazz', 'WR-V', 'Elevate'],
  'Toyota': ['Innova', 'Fortuner', 'Glanza', 'Urban Cruiser', 'Hyryder'],
  'Kia': ['Seltos', 'Sonet', 'Carens', 'EV6'],
  'Volkswagen': ['Polo', 'Virtus', 'Taigun'],
  'Skoda': ['Rapid', 'Octavia', 'Superb', 'Kushaq', 'Slavia'],
  'Renault': ['Kwid', 'Triber', 'Kiger'],
};

const CarCompatibilityChecker: React.FC<CarCompatibilityCheckerProps> = ({ navigate }) => {
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [compatibleProducts, setCompatibleProducts] = useState<typeof products>([]);
  const [showResults, setShowResults] = useState(false);

  const handleCheck = () => {
    if (!selectedBrand || !selectedModel) return;

    const searchModel = selectedModel.toLowerCase();
    const compatible = products.filter(p =>
      p.compatibleCars && p.compatibleCars.some(car =>
        car.toLowerCase().includes(searchModel)
      )
    );

    setCompatibleProducts(compatible.slice(0, 6));
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedBrand('');
    setSelectedModel('');
    setCompatibleProducts([]);
    setShowResults(false);
  };

  return (
    <section className="bg-gradient-to-br from-[#F5EDE0] to-[#E8DCC8] dark:from-gray-800 dark:to-gray-900 py-12 border-y border-[#E8C9A0] dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <p className="font-handwritten text-2xl text-[#8B6F47] mb-2">Find the right fit</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1810] dark:text-white font-serif">
            Find Products for Your Car
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Select your car to see compatible products</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-[#E8C9A0] dark:border-gray-700">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Car Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => { setSelectedBrand(e.target.value); setSelectedModel(''); setShowResults(false); }}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:border-[#8B6F47] transition-colors"
                >
                  <option value="">Select Brand</option>
                  {Object.keys(carData).map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Car Model
                </label>
                <select
                  value={selectedModel}
                  onChange={(e) => { setSelectedModel(e.target.value); setShowResults(false); }}
                  disabled={!selectedBrand}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:border-[#8B6F47] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="">Select Model</option>
                  {selectedBrand && carData[selectedBrand]?.map(model => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCheck}
                disabled={!selectedBrand || !selectedModel}
                className="flex-1 bg-[#8B6F47] hover:bg-[#6B5437] text-white font-bold py-3 rounded-xl transition-all hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Check Compatibility
              </button>
              {showResults && (
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold rounded-xl transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {showResults && (
            <div className="mt-6 animate-slide-up">
              {compatibleProducts.length > 0 ? (
                <>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-center">
                    {compatibleProducts.length} Compatible Product{compatibleProducts.length !== 1 ? 's' : ''} Found
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {compatibleProducts.map(product => (
                      <button
                        key={product.id}
                        onClick={() => navigate({ page: 'product', id: product.id })}
                        className="bg-white dark:bg-gray-800 rounded-xl p-3 border border-gray-200 dark:border-gray-700 hover:border-[#8B6F47] transition-all hover:shadow-md group text-left"
                      >
                        <div className="aspect-square bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden mb-2">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        </div>
                        <p className="text-xs font-semibold text-gray-900 dark:text-white line-clamp-2">{product.name}</p>
                        <p className="text-sm font-bold text-[#8B6F47] mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-8 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                  <p className="text-4xl mb-3">🔍</p>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">
                    No specific products found for {selectedBrand} {selectedModel}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Most of our products are universal fit. Browse all products to see options.
                  </p>
                  <button
                    onClick={() => navigate({ page: 'shop' })}
                    className="mt-4 text-[#8B6F47] font-semibold hover:underline"
                  >
                    Browse All Products →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CarCompatibilityChecker;
