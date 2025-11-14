import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaLeaf, FaShoppingCart, FaRupeeSign, FaPlus, FaEdit, FaTrash, FaCheckCircle } from 'react-icons/fa';

export default function FarmerDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newProduct, setNewProduct] = useState({ name:'', category:'', price:'', quantity:'', description:'' });
  const token = localStorage.getItem('token');

  useEffect(()=>{ fetchData(); }, []);
  const fetchData = async ()=> {
    try { setLoading(true); const [pRes, oRes] = await Promise.all([axios.get('/api/products',{headers:{Authorization:`Bearer ${token}`}}), axios.get('/api/orders/farmer/me',{headers:{Authorization:`Bearer ${token}`}})]); setProducts(pRes.data||[]); setOrders(oRes.data||[]); }
    catch(e){ console.error(e); }
    finally{ setLoading(false); }
  };

  const totalRevenue = orders.reduce((s,o)=>s+(o.totalAmount||0),0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pb-12">
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <h1 className="text-3xl font-bold">Farmer Dashboard</h1>
          <p className="text-green-100 mt-1">Manage products and orders</p>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 mt-8">
        {loading ? <div className="py-12 text-center">Loading...</div> :
        <>
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded shadow">Active Products <div className="text-2xl font-bold">{products.length}</div></div>
            <div className="bg-white p-4 rounded shadow">Orders Received <div className="text-2xl font-bold">{orders.length}</div></div>
            <div className="bg-white p-4 rounded shadow">Total Revenue <div className="text-2xl font-bold">₹{totalRevenue}</div></div>
          </section>

          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-xl font-bold">Your Products</h2>
            <button onClick={()=>setShowAdd(!showAdd)} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded"><FaPlus/> {showAdd? 'Close' : 'Add Product'}</button>
          </div>

          {showAdd && (
            <form onSubmit={async e=>{ e.preventDefault(); await axios.post('/api/products', newProduct, {headers:{Authorization:`Bearer ${token}`}}); setNewProduct({name:'',category:'',price:'',quantity:'',description:''}); setShowAdd(false); fetchData(); }} className="bg-white p-6 rounded shadow mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input className="border p-2 rounded" placeholder="Name" value={newProduct.name} onChange={e=>setNewProduct({...newProduct,name:e.target.value})} required/>
                <input className="border p-2 rounded" placeholder="Category" value={newProduct.category} onChange={e=>setNewProduct({...newProduct,category:e.target.value})} required/>
                <input type="number" className="border p-2 rounded" placeholder="Price" value={newProduct.price} onChange={e=>setNewProduct({...newProduct,price:e.target.value})} required/>
                <input type="number" className="border p-2 rounded" placeholder="Quantity" value={newProduct.quantity} onChange={e=>setNewProduct({...newProduct,quantity:e.target.value})} required/>
              </div>
              <textarea className="w-full border p-2 rounded mt-4" placeholder="Description" value={newProduct.description} onChange={e=>setNewProduct({...newProduct,description:e.target.value})}/>
              <div className="mt-4"><button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Add Product</button></div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(p=>(
              <div key={p._id} className="bg-white rounded shadow p-4 border-t-4 border-green-500">
                <h3 className="font-bold">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.category}</p>
                <div className="mt-3">
                  <div className="text-2xl font-bold text-green-600">₹{p.price}</div>
                  <div className="text-sm text-gray-500">Stock: {p.quantity}</div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded"><FaEdit/> Edit</button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded"><FaTrash/> Delete</button>
                </div>
              </div>
            ))}
          </div>
        </>}
      </main>
    </div>
  );
}
