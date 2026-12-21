import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSearchAll: (query: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onSearchAll,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase().trim();
    const filtered = PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        p.brand.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
    setResults(filtered);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex flex-col justify-start pt-16 sm:pt-20 px-4 md:px-16 animate-in fade-in duration-200">
      <div className="max-w-4xl mx-auto w-full bg-[#18181A] border border-[#2A2A2D] p-6 md:p-8 rounded-sm luxury-shadow">
        {/* Top Header */}
        <div className="flex justify-between items-center border-b border-[#2A2A2D] pb-4 mb-6">
          <div className="flex items-center gap-3 w-full">
            <Search className="w-6 h-6 text-[#A5A5A5]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Cashmere, Outerwear, Silver, Footwear..."
              className="bg-transparent text-white text-lg md:text-xl font-medium outline-none w-full placeholder:text-[#A5A5A5]"
            />
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#A5A5A5] hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Tag Suggestions */}
        {!query && (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A5A5A5]">
              Popular Searches
            </span>
            <div className="flex flex-wrap gap-2">
              {['Cashmere Overcoat', 'Outerwear', 'Silver Ring', 'Footwear', 'Leather Tote', 'Trousers'].map(
                (tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 bg-[#0F0F10] border border-[#2A2A2D] text-xs text-[#A5A5A5] hover:text-white hover:border-[#D4AF37] transition-colors"
                  >
                    {tag}
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {/* Live Results */}
        {query && (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
            <div className="flex justify-between items-center text-xs text-[#A5A5A5]">
              <span>Found {results.length} results</span>
              {results.length > 0 && (
                <button
                  onClick={() => {
                    onSearchAll(query);
                    onClose();
                  }}
                  className="text-white hover:text-[#D4AF37] flex items-center gap-1 font-semibold"
                >
                  View All in Catalog <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <div className="py-12 text-center text-[#A5A5A5] text-sm">
                No luxury items matching "{query}".
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {results.slice(0, 6).map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="flex gap-3 p-2 bg-[#0F0F10] border border-[#2A2A2D] hover:border-white transition-colors cursor-pointer group"
                  >
                    <img
                      src={product.images[0]?.url}
                      alt={product.title}
                      className="w-16 h-20 object-cover"
                    />
                    <div className="flex flex-col justify-center">
                      <span className="text-[10px] text-[#A5A5A5] uppercase">
                        {product.brand.name}
                      </span>
                      <h4 className="text-xs font-semibold text-white group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                        {product.title}
                      </h4>
                      <span className="text-xs font-bold text-white mt-1">
                        ${product.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
