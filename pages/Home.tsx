import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import { PlantType } from '../types';

const Home: React.FC = () => {
  const { products } = useShop();
  
  // Featured products
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-garden h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
            src="https://loremflickr.com/1920/1080/greenhouse,plants?lock=hero"
            alt="Lush Greenhouse"
            className="w-full h-full object-cover opacity-20"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-earth-beige/80 via-earth-beige/60 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-earth-brown leading-tight">
              Bring Nature <br /> Home <span className="text-plant-primary">🌱</span>
            </h1>
            <p className="text-lg text-earth-brown/80 leading-relaxed max-w-lg">
              Discover our curated collection of exotic indoor plants, sustainable pots, and expert tools to create your own indoor sanctuary.
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/shop" className="px-8 py-3 bg-plant-primary text-white rounded-full font-semibold hover:bg-plant-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                Shop Now
              </Link>
              <Link to="/shop?category=Exotic" className="px-8 py-3 bg-white text-plant-primary border border-plant-primary rounded-full font-semibold hover:bg-plant-tint transition-all">
                View Exotic
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-earth-clay p-6 rounded-xl border border-earth-stone/50 shadow-sm flex items-start gap-4">
            <div className="p-3 bg-plant-tint rounded-lg text-plant-primary">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-earth-brown mb-1">Fast Delivery</h3>
              <p className="text-sm text-earth-brown/70">Free shipping on orders over $100. Delivered safely to your door.</p>
            </div>
          </div>
          <div className="bg-earth-clay p-6 rounded-xl border border-earth-stone/50 shadow-sm flex items-start gap-4">
            <div className="p-3 bg-plant-tint rounded-lg text-plant-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-earth-brown mb-1">Health Guarantee</h3>
              <p className="text-sm text-earth-brown/70">If your plant arrives damaged, we'll replace it for free within 14 days.</p>
            </div>
          </div>
          <div className="bg-earth-clay p-6 rounded-xl border border-earth-stone/50 shadow-sm flex items-start gap-4">
            <div className="p-3 bg-plant-tint rounded-lg text-plant-primary">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-earth-brown mb-1">Expert Care Tips</h3>
              <p className="text-sm text-earth-brown/70">Every plant comes with a detailed care card and lifetime support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-serif font-bold text-center text-earth-brown mb-10">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Indoor Plants', img: 'https://loremflickr.com/400/500/indoor,plant?lock=20', link: PlantType.Indoor },
            { name: 'Exotic Rare', img: 'https://loremflickr.com/400/500/exotic,plant?lock=21', link: PlantType.Exotic },
            { name: 'Outdoor', img: 'https://loremflickr.com/400/500/garden,flowers?lock=22', link: PlantType.Outdoor },
            { name: 'Pots & Tools', img: 'https://loremflickr.com/400/500/gardening,tools?lock=23', link: PlantType.Pots },
          ].map((cat, idx) => (
            <Link key={idx} to={`/shop?category=${cat.link}`} className="group relative rounded-xl overflow-hidden aspect-[4/5] shadow-md">
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                <h3 className="text-white font-serif text-xl font-bold">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-plant-primary font-semibold tracking-wide uppercase text-sm">Customer Favorites</span>
            <h2 className="text-3xl font-serif font-bold text-earth-brown mt-1">Best Sellers</h2>
          </div>
          <Link to="/shop" className="text-plant-primary font-medium hover:text-plant-dark flex items-center gap-1 group">
            View All <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Blog Teaser */}
      <section className="bg-earth-clay py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center text-earth-brown mb-10">Plant Care Journal</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { title: "5 Tips for Monstera Growth", desc: "How to get those beautiful fenestrations.", img: "https://loremflickr.com/600/400/monstera,growth?lock=30" },
               { title: "Winter Plant Care Guide", desc: "Keep your green friends happy during the cold.", img: "https://loremflickr.com/600/400/winter,garden?lock=31" },
               { title: "Repotting 101", desc: "When and how to give your plants more space.", img: "https://loremflickr.com/600/400/potting,soil?lock=32" },
             ].map((blog, i) => (
               <div key={i} className="bg-earth-beige rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
                 <img src={blog.img} alt={blog.title} className="w-full h-48 object-cover" />
                 <div className="p-6">
                   <h3 className="font-serif font-bold text-xl mb-2 text-earth-brown">{blog.title}</h3>
                   <p className="text-earth-brown/80 text-sm mb-4">{blog.desc}</p>
                   <a href="#" className="text-plant-primary font-medium text-sm hover:underline">Read Article</a>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;