"use client";

import React, { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

const CATEGORIES = [
  "All",
  "Cooling Appliances",
  "Kitchen Appliances",
  "Cleaning and Laundry",
  "Heating and Comfort",
  "Small Home Appliances"
];

// Yahan maine real images ke working links add kar diye hain
const INITIAL_PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'Smart Inverter AC', 
    price: 899, 
    category: 'Cooling Appliances', 
    image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=500' 
  },
  { 
    id: '2', 
    name: 'Double Door Fridge', 
    price: 1200, 
    category: 'Kitchen Appliances', 
    image: 'https://images.unsplash.com/photo-1571175432270-48225e838c24?auto=format&fit=crop&q=80&w=500' 
  },
  { 
    id: '3', 
    name: 'Front Load Washer', 
    price: 550, 
    category: 'Cleaning and Laundry', 
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&q=80&w=500' 
  },
  { 
    id: '4', 
    name: 'Electric Room Heater', 
    price: 120, 
    category: 'Heating and Comfort', 
    image: 'https://images.unsplash.com/photo-1631034341957-c3761376829a?auto=format&fit=crop&q=80&w=500' 
  },
  { 
    id: '5', 
    name: 'Digital Microwave', 
    price: 200, 
    category: 'Small Home Appliances', 
    image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80&w=500' 
  },
  { 
    id: '6', 
    name: 'Vacuum Cleaner', 
    price: 310, 
    category: 'Cleaning and Laundry', 
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=500' 
  }
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const savedProducts = localStorage.getItem('store_products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('store_products', JSON.stringify(INITIAL_PRODUCTS));
    }

    const savedCart = localStorage.getItem('store_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('store_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                NOORE ELECTRONICS
              </h1>
            </div>
            <div className="hidden md:flex space-x-8 font-medium">
              <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
              <a href="/admin" className="hover:text-blue-600 transition-colors">Admin</a>
            </div>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 bg-blue-50 rounded-full hover:bg-blue-100 transition-all group"
            >
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <header className="relative overflow-hidden bg-slate-900 py-24">
        <div className="absolute inset-0 opacity-30 bg-[linear-gradient(45deg,#3b82f6_25%,transparent_25%,transparent_50%,#3b82f6_50%,#3b82f6_75%,transparent_75%,transparent)] bg-[length:64px_64px] animate-[slide_2s_linear_infinite]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Upgrade Your Living <br/>
            <span className="text-cyan-400">With Smart Technology</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Premium cooling, kitchen, and laundry appliances designed for the modern home. Efficiency meets elegance.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30">
              Shop Now
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
              <div className="aspect-square relative overflow-hidden bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=500&auto=format&fit=crop"; }}
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-blue-600 shadow-sm">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-800 mb-1">{product.name}</h3>
                <p className="text-2xl font-black text-blue-600 mb-4">${product.price}</p>
                <button 
                  onClick={() => addToCart(product)}
                  className="mt-auto w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 group"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-[slideIn_0.3s_ease-out]">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold flex items-center gap-2">
                Shopping Cart <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">{cartCount}</span>
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-200 rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  </div>
                  <p className="text-gray-500 font-medium">Your cart is empty</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-center bg-gray-50 p-3 rounded-xl">
                    <img src={item.image} className="w-20 h-20 object-cover rounded-lg border" />
                    <div className="flex-grow">
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-blue-600 font-bold">${item.price}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <button onClick={() => updateQuantity(item.id, -1)} className="w-7 h-7 flex items-center justify-center bg-white border rounded shadow-sm hover:bg-gray-50">-</button>
                        <span className="font-medium text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="w-7 h-7 flex items-center justify-center bg-white border rounded shadow-sm hover:bg-gray-50">+</button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t bg-slate-50">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-500 font-medium">Total Amount</span>
                <span className="text-3xl font-black text-slate-900">${cartTotal.toFixed(2)}</span>
              </div>
              <button 
                disabled={cart.length === 0}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
              >
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Info Sections */}
      <section className="max-w-7xl mx-auto px-4 mb-32">
        <h2 className="text-4xl font-black text-center mb-12">
          Know More About <span className="text-blue-600">Noore Electronics</span>
        </h2>
        <div className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-6">
          <div className="min-w-[320px] md:min-w-[420px] snap-center bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition cursor-pointer group border border-gray-100">
            <div className="w-14 h-14 bg-blue-600 text-white rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">
              🏢
            </div>
            <h3 className="text-2xl font-black mb-4 group-hover:text-blue-600 transition">
              About Us
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Noore Electronics is a premium electronics & home appliances brand,
              focused on modern living, durability, and customer trust.
            </p>
            <span className="inline-block mt-6 font-bold text-blue-600">Learn More →</span>
          </div>

          <div className="min-w-[320px] md:min-w-[420px] snap-center bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition cursor-pointer group border border-gray-100">
            <div className="w-14 h-14 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">
              🛠️
            </div>
            <h3 className="text-2xl font-black mb-4 group-hover:text-indigo-600 transition">
              Our Services
            </h3>
            <ul className="text-slate-600 space-y-2">
              <li>✔ Home Delivery</li>
              <li>✔ Installation Support</li>
              <li>✔ Warranty Assistance</li>
              <li>✔ After Sales Care</li>
            </ul>
            <span className="inline-block mt-6 font-bold text-indigo-600">View Services →</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <h3 className="text-xl font-bold mb-4">Noore Electronics</h3>
              <p className="text-gray-400 leading-relaxed">Your premium destination for high-quality home appliances and smart electronics solutions.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-blue-400">Cooling</a></li>
                <li><a href="#" className="hover:text-blue-400">Kitchen</a></li>
                <li><a href="#" className="hover:text-blue-400">Small Appliances</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-gray-400">Email: sales@noore.com</p>
              <p className="text-gray-400">Support: 24/7 Available</p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-gray-500 text-sm">
            © 2026 Noore Electronics Store. All rights reserved.
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes slide {
          from { background-position: 0 0; }
          to { background-position: 64px 64px; }
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}