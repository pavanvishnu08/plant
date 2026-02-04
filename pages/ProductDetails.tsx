import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingBag, Droplets, Sun, Thermometer, Bot, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { getPlantCareAdvice } from '../services/geminiService';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  
  // AI Modal State
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const product = products.find(p => p.id === id);

  useEffect(() => {
    if (!product) return;
    window.scrollTo(0,0);
  }, [product]);

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;

    setIsLoadingAi(true);
    setAiResponse('');
    
    const answer = await getPlantCareAdvice(product.name, aiQuestion);
    
    setAiResponse(answer);
    setIsLoadingAi(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate(-1)} className="text-earth-brown/70 hover:text-plant-primary mb-6 flex items-center gap-1">
        &larr; Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-2xl overflow-hidden bg-earth-clay shadow-md">
            <img 
              src={product.images[activeImg]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-4">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImg(idx)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${activeImg === idx ? 'border-plant-primary ring-2 ring-plant-tint' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="bg-plant-tint text-plant-dark text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">{product.category}</span>
            <div className="flex items-center text-floral-yellow text-sm">
              <Star className="h-4 w-4 fill-current" />
              <span className="ml-1 font-medium text-earth-brown">{product.rating} (124 Reviews)</span>
            </div>
          </div>
          
          <h1 className="text-4xl font-serif font-bold text-earth-brown mb-4">{product.name}</h1>
          <p className="text-3xl font-bold text-plant-primary mb-6">${product.price.toFixed(2)}</p>
          
          <p className="text-earth-brown/80 leading-relaxed mb-8">{product.description}</p>

          {/* Care Cards */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-earth-clay rounded-xl border border-earth-stone/50 text-center">
              <Droplets className="h-6 w-6 text-functional-info mx-auto mb-2" />
              <div className="text-xs text-earth-brown/60 uppercase font-bold">Water</div>
              <div className="text-sm font-medium text-earth-brown">{product.care.water}</div>
            </div>
            <div className="p-4 bg-earth-clay rounded-xl border border-earth-stone/50 text-center">
              <Sun className="h-6 w-6 text-floral-yellow mx-auto mb-2" />
              <div className="text-xs text-earth-brown/60 uppercase font-bold">Light</div>
              <div className="text-sm font-medium text-earth-brown">{product.care.sunlight}</div>
            </div>
            <div className="p-4 bg-earth-clay rounded-xl border border-earth-stone/50 text-center">
              <Thermometer className="h-6 w-6 text-floral-coral mx-auto mb-2" />
              <div className="text-xs text-earth-brown/60 uppercase font-bold">Temp</div>
              <div className="text-sm font-medium text-earth-brown">{product.care.temperature}</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 mb-8 border-b border-earth-stone pb-8">
            <div className="flex items-center border border-earth-stone rounded-full">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-earth-brown hover:bg-earth-clay rounded-l-full"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-bold text-earth-brown">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center text-earth-brown hover:bg-earth-clay rounded-r-full"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-floral-coral text-white font-bold py-3 px-8 rounded-full hover:bg-floral-coral/90 transition shadow-lg flex items-center justify-center gap-2"
            >
              <ShoppingBag className="h-5 w-5" /> Add to Cart
            </button>
          </div>

          {/* AI Feature */}
          <div className="bg-gradient-garden border border-plant-mint rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-full shadow-sm">
                <Bot className="h-6 w-6 text-plant-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-earth-brown">Have specific care questions?</h3>
                <p className="text-sm text-earth-brown/70 mb-3">Our AI Botanist can help you understand how to best care for your {product.name}.</p>
                <button 
                  onClick={() => setIsAiModalOpen(true)}
                  className="text-plant-primary font-bold text-sm hover:underline"
                >
                  Ask the Botanist &rarr;
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* AI Modal */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-earth-beige rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-4 border-b border-earth-stone flex justify-between items-center bg-plant-tint">
              <h3 className="font-serif font-bold text-lg flex items-center gap-2 text-earth-brown">
                <Bot className="h-5 w-5 text-plant-primary" /> Ask Plant Bot
              </h3>
              <button onClick={() => setIsAiModalOpen(false)} className="text-earth-brown/50 hover:text-functional-error">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-sm text-earth-brown/80 mb-4">
                Ask anything about <strong>{product.name}</strong> (e.g., "Is it safe for cats?", "How often should I fertilize?").
              </p>
              
              {aiResponse && (
                <div className="mb-6 p-4 bg-plant-tint border border-plant-mint rounded-lg text-sm text-earth-brown animate-fade-in">
                  <span className="font-bold block mb-1 text-plant-primary">Botanist says:</span>
                  {aiResponse}
                </div>
              )}

              <form onSubmit={handleAskAi}>
                <textarea
                  className="w-full p-3 border border-earth-stone rounded-xl focus:ring-2 focus:ring-plant-primary focus:border-plant-primary outline-none text-sm bg-white"
                  rows={3}
                  placeholder="Type your question here..."
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                />
                <button 
                  type="submit" 
                  disabled={isLoadingAi || !aiQuestion.trim()}
                  className={`mt-4 w-full py-2 rounded-lg font-bold text-white transition ${isLoadingAi ? 'bg-gray-400' : 'bg-plant-primary hover:bg-plant-dark'}`}
                >
                  {isLoadingAi ? 'Thinking...' : 'Ask Question'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductDetails;