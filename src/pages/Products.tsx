import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Search, SlidersHorizontal, BookOpen, Layers, ArrowRight } from 'lucide-react';
import { productsData } from '../data/products';
import type { Product } from '../data/products';
import { ProductModal } from '../components/ProductModal';

export const Products: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'stem' | 'robotics'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Filtered products list
  const filteredProducts = productsData.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.learningOutcome.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Stagger animate cards whenever filters change
  useEffect(() => {
    gsap.fromTo('.product-card-anim', 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 }
    );
  }, [selectedCategory, searchQuery]);

  const openProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div ref={containerRef} className="py-12 md:py-20 bg-[#fcfdfd]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl text-left mb-16">
          <span className="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-brand-orange/10 text-brand-orange rounded-full">
            Kits Catalog
          </span>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
            Our STEM & Robotics Learning Kits
          </h1>
          <p className="text-slate-500 text-base leading-relaxed">
            Discover hands-on project kits engineered to ignite curiosity and foster deep problem-solving skills in science, coding, and electronics.
          </p>
        </div>

        {/* Filter Toolbar Section */}
        <div className="bg-slate-50 p-4 md:p-6 rounded-3xl border border-slate-200/50 mb-12 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          
          {/* Categories Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/15'
                  : 'bg-white text-slate-600 hover:text-brand-orange border border-slate-200/60'
              }`}
            >
              All Products
            </button>
            <button
              onClick={() => setSelectedCategory('stem')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === 'stem'
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/15'
                  : 'bg-white text-slate-600 hover:text-brand-orange border border-slate-200/60'
              }`}
            >
              STEM Kits
            </button>
            <button
              onClick={() => setSelectedCategory('robotics')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === 'robotics'
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/15'
                  : 'bg-white text-slate-600 hover:text-brand-orange border border-slate-200/60'
              }`}
            >
              Robotics Kits
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search kits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-brand-orange shadow-inner"
            />
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-brand-orange" />
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'Kit' : 'Kits'}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="product-card-anim bg-white rounded-3xl border border-slate-200/50 overflow-hidden flex flex-col justify-between shadow-sm group hover:shadow-xl hover:border-slate-200 transition-all duration-300"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-square bg-slate-50/50 p-6 flex items-center justify-center border-b border-slate-100 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-[160px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                    <span className="absolute top-4 left-4 text-[10px] uppercase font-extrabold tracking-widest px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-500 shadow-sm">
                      {product.category === 'stem' ? 'STEM' : 'Robotics'}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-100/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>

                  {/* Card Info */}
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-2">
                      <Layers className="w-3.5 h-3.5 text-brand-orange" />
                      <span>{product.ageGroup.split(' ')[0] + ' ' + product.ageGroup.split(' ')[1]}</span>
                    </div>

                    <h3 className="font-display font-bold text-slate-900 text-lg mb-3 leading-snug group-hover:text-brand-orange transition-colors">
                      {product.name}
                    </h3>
                    
                    <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Outcome & Details Button */}
                <div className="px-6 pb-6 pt-2">
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 mb-5 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1 flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-blue-500" /> Outcome
                    </span>
                    <span className="text-xs text-slate-600 font-medium block leading-normal line-clamp-2">
                      {product.learningOutcome}
                    </span>
                  </div>

                  <button
                    onClick={() => openProductDetails(product)}
                    className="w-full bg-slate-100 hover:bg-brand-orange group-hover:bg-brand-orange text-slate-700 hover:text-white group-hover:text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer"
                  >
                    View Details & Specs
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <span className="text-3xl">🔍</span>
            <h3 className="font-display text-lg font-bold text-slate-900 mt-4">No kits match your search</h3>
            <p className="text-slate-400 text-sm mt-1">Try modifying your query or category filters.</p>
          </div>
        )}

      </div>

      {/* Product Details Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct(null);
        }}
      />
    </div>
  );
};
export default Products;
