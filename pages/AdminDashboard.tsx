import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Plus, Edit, Trash, BarChart3, Users } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';
import { MOCK_PRODUCTS } from '../constants';
import { Product, PlantType, Difficulty, LightRequirement } from '../types';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { products, orders } = useShop(); // In a real app, delete would modify context state
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');

  // Mock state for products just for this view (since context is mostly read-only mock)
  const [adminProducts, setAdminProducts] = useState(products);

  if (!user?.isAdmin) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-functional-error mb-4">Access Denied</h1>
        <p className="text-earth-brown mb-4">You do not have permission to view this page.</p>
        <button onClick={() => navigate('/')} className="text-plant-primary underline">Return Home</button>
      </div>
    );
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setAdminProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-earth-beige">
      
      {/* Sidebar / Topbar */}
      <div className="bg-plant-dark text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-serif font-bold flex items-center gap-2">
            <Package className="h-5 w-5" /> Admin Dashboard
          </h1>
          <div className="flex space-x-4">
             <button 
               onClick={() => setActiveTab('products')}
               className={`px-3 py-1 rounded-md text-sm font-medium ${activeTab === 'products' ? 'bg-plant-primary' : 'hover:bg-plant-primary/50'}`}
             >
               Products
             </button>
             <button 
               onClick={() => setActiveTab('orders')}
               className={`px-3 py-1 rounded-md text-sm font-medium ${activeTab === 'orders' ? 'bg-plant-primary' : 'hover:bg-plant-primary/50'}`}
             >
               Orders
             </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-earth-clay p-6 rounded-xl shadow-sm border border-earth-stone/50 flex items-center gap-4">
             <div className="p-3 bg-blue-100 text-blue-600 rounded-full"><Package className="h-6 w-6" /></div>
             <div>
               <div className="text-sm text-earth-brown/60">Total Products</div>
               <div className="text-2xl font-bold text-earth-brown">{adminProducts.length}</div>
             </div>
          </div>
          <div className="bg-earth-clay p-6 rounded-xl shadow-sm border border-earth-stone/50 flex items-center gap-4">
             <div className="p-3 bg-green-100 text-green-600 rounded-full"><BarChart3 className="h-6 w-6" /></div>
             <div>
               <div className="text-sm text-earth-brown/60">Total Revenue</div>
               <div className="text-2xl font-bold text-earth-brown">$12,450</div>
             </div>
          </div>
          <div className="bg-earth-clay p-6 rounded-xl shadow-sm border border-earth-stone/50 flex items-center gap-4">
             <div className="p-3 bg-purple-100 text-purple-600 rounded-full"><Users className="h-6 w-6" /></div>
             <div>
               <div className="text-sm text-earth-brown/60">Active Customers</div>
               <div className="text-2xl font-bold text-earth-brown">1,203</div>
             </div>
          </div>
        </div>

        {/* Main Content */}
        {activeTab === 'products' ? (
          <div className="bg-earth-clay rounded-xl shadow-sm border border-earth-stone/50 overflow-hidden">
            <div className="p-6 border-b border-earth-stone/50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-earth-brown">Inventory Management</h2>
              <button className="flex items-center gap-2 bg-plant-primary text-white px-4 py-2 rounded-lg hover:bg-plant-dark transition">
                <Plus className="h-4 w-4" /> Add Product
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-earth-beige text-earth-brown/60 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3">Category</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3">Stock</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-earth-stone/50">
                  {adminProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-earth-beige">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img src={p.images[0]} className="w-10 h-10 rounded object-cover" alt="" />
                        <span className="font-medium text-earth-brown">{p.name}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-earth-brown/80">{p.category}</td>
                      <td className="px-6 py-4 font-medium text-earth-brown">${p.price}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.stock < 10 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                          {p.stock} In Stock
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Edit className="h-4 w-4" /></button>
                          <button onClick={() => handleDelete(p.id)} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash className="h-4 w-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-earth-clay rounded-xl shadow-sm border border-earth-stone/50 p-8 text-center text-earth-brown/60">
            <h2 className="text-lg font-bold text-earth-brown mb-2">Orders</h2>
            {orders.length === 0 ? "No orders placed in this session yet." : (
               <ul className="text-left space-y-4">
                 {orders.map(o => (
                   <li key={o.id} className="p-4 border border-earth-stone/50 rounded-lg">
                      <div className="flex justify-between font-bold text-earth-brown">
                        <span>Order #{o.id}</span>
                        <span>${o.total.toFixed(2)}</span>
                      </div>
                      <div className="text-sm text-earth-brown/60">{new Date(o.date).toLocaleDateString()}</div>
                      <div className="text-sm text-functional-success mt-1">{o.status}</div>
                   </li>
                 ))}
               </ul>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;