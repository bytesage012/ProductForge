import React, { useState } from 'react';
import { Package, Plus, Edit, Trash2, Search, Filter } from 'lucide-react';

const App = () => {
  const [products] = useState([
    { id: 1, name: 'Premium Widget', category: 'Electronics', price: 299.99, stock: 45, status: 'active' },
    { id: 2, name: 'Pro Gadget', category: 'Accessories', price: 149.99, stock: 12, status: 'low-stock' },
    { id: 3, name: 'Elite Tool', category: 'Tools', price: 499.99, stock: 0, status: 'out-of-stock' }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'green';
      case 'low-stock': return 'yellow';
      case 'out-of-stock': return 'red';
      default: return 'gray';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900/20 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/50">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">ProductForge</h1>
                <p className="text-indigo-400 text-sm">Product Management Platform</p>
              </div>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add Product
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Total Products', value: '156', color: 'indigo' },
            { label: 'Active', value: '142', color: 'green' },
            { label: 'Low Stock', value: '14', color: 'yellow' }
          ].map((stat, i) => (
            <div key={i} className={`bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-${stat.color}-500/30`}>
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl border border-gray-700/50 overflow-hidden">
          <div className="p-6 border-b border-gray-700/50 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Products</h2>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 bg-gray-700/30 rounded-lg px-4 py-2">
                <Search className="w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search..." className="bg-transparent text-white text-sm outline-none w-48" />
              </div>
              <button className="px-4 py-2 bg-gray-700/30 rounded-lg text-gray-400 hover:text-white transition-all">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700/30">
                <tr>
                  <th className="text-left p-4 text-gray-400 font-semibold text-sm">Product</th>
                  <th className="text-left p-4 text-gray-400 font-semibold text-sm">Category</th>
                  <th className="text-right p-4 text-gray-400 font-semibold text-sm">Price</th>
                  <th className="text-right p-4 text-gray-400 font-semibold text-sm">Stock</th>
                  <th className="text-left p-4 text-gray-400 font-semibold text-sm">Status</th>
                  <th className="text-right p-4 text-gray-400 font-semibold text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className="border-b border-gray-700/30 hover:bg-gray-700/20 transition-colors">
                    <td className="p-4 text-white font-medium">{product.name}</td>
                    <td className="p-4 text-gray-400">{product.category}</td>
                    <td className="p-4 text-right text-white font-semibold">${product.price}</td>
                    <td className="p-4 text-right text-white">{product.stock}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 bg-${getStatusColor(product.status)}-500/20 text-${getStatusColor(product.status)}-400 rounded-lg text-sm font-medium`}>
                        {product.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
