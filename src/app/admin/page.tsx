"use client";

import React, { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

const CATEGORIES = [
  "Cooling Appliances",
  "Kitchen Appliances",
  "Cleaning and Laundry",
  "Heating and Comfort",
  "Small Home Appliances"
];

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState<Product[]>([]);

  // New Product Form State
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState(CATEGORIES[0]);
  const [newImage, setNewImage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem('store_products');
    if (saved) setProducts(JSON.parse(saved));

    const adminSession = localStorage.getItem('admin_session');
    if (adminSession === 'true') setIsLoggedIn(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "noore123") {
      setIsLoggedIn(true);
      localStorage.setItem('admin_session', 'true');
    } else {
      alert("Invalid Credentials");
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('admin_session');
  };

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice || !newImage) return;

    const newProd: Product = {
      id: Date.now().toString(),
      name: newName,
      price: parseFloat(newPrice),
      category: newCategory,
      image: newImage
    };

    const updated = [...products, newProd];
    setProducts(updated);
    localStorage.setItem('store_products', JSON.stringify(updated));

    // Reset Form
    setNewName("");
    setNewPrice("");
    setNewImage("");
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem('store_products', JSON.stringify(updated));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-200">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-slate-900 mb-2">Admin Login</h1>
            <p className="text-gray-500">Access the store inventory</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all">
              Login to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-blue-600">STORE CONTROL PANEL</h1>
            <a href="/" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">View Live Store</a>
          </div>
          <button onClick={logout} className="text-sm font-bold text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg">Logout</button>
        </nav>

        <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border sticky top-24">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
                Add New Product
              </h2>
              <form onSubmit={addProduct} className="space-y-4">
                <input 
                  placeholder="Product Name"
                  className="w-full p-3 rounded-xl border bg-gray-50 focus:bg-white transition-all"
                  value={newName} onChange={(e) => setNewName(e.target.value)}
                />
                <input 
                  type="number"
                  placeholder="Price ($)"
                  className="w-full p-3 rounded-xl border bg-gray-50 focus:bg-white transition-all"
                  value={newPrice} onChange={(e) => setNewPrice(e.target.value)}
                />
                <select 
                  className="w-full p-3 rounded-xl border bg-gray-50 focus:bg-white transition-all"
                  value={newCategory} onChange={(e) => setNewCategory(e.target.value)}
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <input 
                  placeholder="Image URL (Unsplash or Placeholder)"
                  className="w-full p-3 rounded-xl border bg-gray-50 focus:bg-white transition-all"
                  value={newImage} onChange={(e) => setNewImage(e.target.value)}
                />
                <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg">
                  Upload Product
                </button>
              </form>
            </div>
          </div>

          {/* Product List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Product</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Price</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={product.image} className="w-10 h-10 rounded-lg object-cover" />
                          <span className="font-bold text-slate-700">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{product.category}</td>
                      <td className="px-6 py-4 font-bold text-blue-600">${product.price}</td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => deleteProduct(product.id)}
                          className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {products.length === 0 && (
                <div className="p-20 text-center text-gray-400">
                  No products found. Start adding some!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    </>
  );
}
