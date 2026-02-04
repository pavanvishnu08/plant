import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import { CATEGORIES, MOCK_PRODUCTS } from '../constants';
import { PlantType, Difficulty, LightRequirement } from '../types';

const Shop: React.FC = () => {
  const { products } = useShop();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<number>(200);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    let result = products;

    // Filter by Search Query
    if (initialSearch) {
       const lower = initialSearch.toLowerCase();
       result = result.filter(p => p.name.toLowerCase().includes(lower));
    }

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by Difficulty
    if (selectedDifficulty !== 'all') {
      result = result.filter(p => p.care.difficulty === selectedDifficulty);
    }

    // Filter by Price
    result = result.filter(p => p.price <= priceRange);

    setFilteredProducts(result);
  }, [selectedCategory, selectedDifficulty, priceRange, products, initialSearch]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-earth-brown">Shop Plants</h1>
          <p className="text-earth-brown/60 text-sm mt-1">{filteredProducts.length} results found</p>
        </div>
        <button 
          className="md:hidden flex items-center gap-2 px-4 py-2 border border-earth-stone rounded-lg text-earth-brown"
          onClick={() => setShowMobileFilters(true)}
        >
          <Filter className="h-4 w-4" /> Filters
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className={`
          fixed md:relative inset-0 z-40 bg-earth-beige md:bg-transparent md:w-64 p-6 md:p-0 overflow-y-auto md:overflow-visible transition-transform duration-300
          ${showMobileFilters ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="flex justify-between items-center md:hidden mb-6">
            <h2 className="text-xl font-bold text-earth-brown">Filters</h2>
            <button onClick={() => setShowMobileFilters(false)}><X className="h-6 w-6 text-earth-brown" /></button>
          </div>

          <div className="space-y-8">
            
            {/* Categories */}
            <div>
              <h3 className="font-bold text-earth-brown mb-4">Categories</h3>
              <div className="space-y-2">
                {CATEGORIES.map(cat => (
                  <label key={cat.id} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category"
                      checked={selectedCategory === cat.id}
                      onChange={() => setSelectedCategory(cat.id)}
                      className="accent-plant-primary h-4 w-4"
                    />
                    <span className={`text-sm ${selectedCategory === cat.id ? 'text-plant-primary font-medium' : 'text-earth-brown/80 group-hover:text-plant-primary'}`}>
                      {cat.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-bold text-earth-brown mb-4">Price Range</h3>
              <input 
                type="range" 
                min="0" 
                max="200" 
                value={priceRange} 
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-plant-primary"
              />
              <div className="flex justify-between text-sm text-earth-brown/70 mt-2">
                <span>$0</span>
                <span>${priceRange}</span>
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <h3 className="font-bold text-earth-brown mb-4">Care Level</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="difficulty"
                    checked={selectedDifficulty === 'all'}
                    onChange={() => setSelectedDifficulty('all')}
                    className="accent-plant-primary" 
                  />
                  <span className="text-sm text-earth-brown/80">All Levels</span>
                </label>
                {[Difficulty.Beginner, Difficulty.Intermediate, Difficulty.Expert].map(lvl => (
                   <label key={lvl} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="radio" 
                      name="difficulty"
                      checked={selectedDifficulty === lvl}
                      onChange={() => setSelectedDifficulty(lvl)}
                      className="accent-plant-primary" 
                    />
                    <span className="text-sm text-earth-brown/80">{lvl}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-earth-clay rounded-xl">
              <p className="text-earth-brown/70 text-lg">No plants found matching your criteria.</p>
              <button 
                onClick={() => { setSelectedCategory('all'); setPriceRange(200); setSelectedDifficulty('all'); }}
                className="mt-4 text-plant-primary font-medium hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Shop;