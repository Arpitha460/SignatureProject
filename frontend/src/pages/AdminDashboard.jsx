import React, { useMemo, useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/context/AuthContext';
import { 
  getOrders, saveOrders, 
  getProducts, saveProducts, addProduct, updateProduct, deleteProduct,
  getCollections, saveCollections, addCollection, updateCollection, deleteCollection,
  getOffers, saveOffers, addOffer, updateOffer, deleteOffer
} from '@/lib/storage';

const AdminDashboard = () => {
  const { users, updatePassword, currentUser } = useAuth();
  const [orders, setOrders] = useState(getOrders());
  const [products, setProducts] = useState(getProducts());
  const [collections, setCollections] = useState(getCollections());
  const [offers, setOffers] = useState(getOffers());
  const [filter, setFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('dashboard');

  // Product form states
  const [newProduct, setNewProduct] = useState({ name: '', category: '', basePrice: 0, measurementCharge: 0, embroideryCharge: 0 });
  const [editingProduct, setEditingProduct] = useState(null);
  const [newCollection, setNewCollection] = useState({ name: '', bannerImage: '' });
  const [editingCollection, setEditingCollection] = useState(null);
  const [newOffer, setNewOffer] = useState({ type: 'percentage', value: 0, appliesTo: 'all', startDate: '', endDate: '' });
  const [editingOffer, setEditingOffer] = useState(null);

  // Product handlers
  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.category) return alert('Enter name and category');
    addProduct(newProduct);
    setProducts(getProducts());
    setNewProduct({ name: '', category: '', basePrice: 0, measurementCharge: 0, embroideryCharge: 0 });
  };

  const handleUpdateProduct = (id) => {
    if (!editingProduct) return;
    updateProduct(id, editingProduct);
    setProducts(getProducts());
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id) => {
    if (!confirm('Delete product?')) return;
    deleteProduct(id);
    setProducts(getProducts());
  };

  // Collection handlers
  const handleAddCollection = () => {
    if (!newCollection.name) return alert('Enter collection name');
    addCollection(newCollection);
    setCollections(getCollections());
    setNewCollection({ name: '', bannerImage: '' });
  };

  const handleUpdateCollection = (id) => {
    if (!editingCollection) return;
    updateCollection(id, editingCollection);
    setCollections(getCollections());
    setEditingCollection(null);
  };

  const handleDeleteCollection = (id) => {
    if (!confirm('Delete collection?')) return;
    deleteCollection(id);
    setCollections(getCollections());
  };

  // Offer handlers
  const handleAddOffer = () => {
    if (!newOffer.startDate || !newOffer.endDate) return alert('Set start and end dates');
    addOffer(newOffer);
    setOffers(getOffers());
    setNewOffer({ type: 'percentage', value: 0, appliesTo: 'all', startDate: '', endDate: '' });
  };

  const handleUpdateOffer = (id) => {
    if (!editingOffer) return;
    updateOffer(id, editingOffer);
    setOffers(getOffers());
    setEditingOffer(null);
  };

  const handleDeleteOffer = (id) => {
    if (!confirm('Delete offer?')) return;
    deleteOffer(id);
    setOffers(getOffers());
  };

  const handlePasswordChange = (userId) => {
    const newPass = prompt('Enter new password for user');
    if (!newPass) return;
    updatePassword(userId, newPass);
    alert('Password updated');
  };

  const changeStatus = (orderId, status) => {
    const next = orders.map(o => o.orderId === orderId ? { ...o, status } : o);
    setOrders(next);
    saveOrders(next);
  };

  const totals = useMemo(() => {
    const totalUsers = users.length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    return { totalUsers, totalOrders, totalRevenue };
  }, [users, orders]);

  return (
    <div className="min-h-screen bg-luxury-bg">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl text-luxury-text mb-6">Admin Dashboard</h1>

          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6 border-b border-luxury-border flex-wrap">
            {['dashboard', 'products', 'collections', 'offers', 'users'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm uppercase tracking-widest ${activeTab === tab ? 'text-luxury-accent border-b-2 border-luxury-accent' : 'text-luxury-muted'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="glass-panel p-6">
                  <p className="text-xs text-luxury-muted">Total Users</p>
                  <p className="text-2xl text-luxury-text">{totals.totalUsers}</p>
                </div>
                <div className="glass-panel p-6">
                  <p className="text-xs text-luxury-muted">Total Orders</p>
                  <p className="text-2xl text-luxury-text">{totals.totalOrders}</p>
                </div>
                <div className="glass-panel p-6">
                  <p className="text-xs text-luxury-muted">Total Revenue</p>
                  <p className="text-2xl text-luxury-text">₹{(totals.totalRevenue || 0).toLocaleString()}</p>
                </div>
              </div>

              <div className="glass-panel p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg text-luxury-text">Orders</h2>
                  <select value={filter} onChange={(e) => setFilter(e.target.value)} className="bg-transparent border border-luxury-border p-2 text-sm">
                    <option value="all">All</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-xs text-luxury-muted border-b border-luxury-border">
                        <th className="py-2">Order ID</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.filter(o => filter === 'all' ? true : o.status === filter).map(order => (
                        <tr key={order.orderId} className="border-b border-luxury-border">
                          <td className="py-3">{order.orderId}</td>
                          <td>{order.shippingInfo?.fullName}</td>
                          <td>₹{(order.total || 0).toLocaleString()}</td>
                          <td>{order.status}</td>
                          <td className="space-x-2">
                            <button onClick={() => changeStatus(order.orderId, 'shipped')} className="text-xs underline">Ship</button>
                            <button onClick={() => changeStatus(order.orderId, 'delivered')} className="text-xs underline">Deliver</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="glass-panel p-6">
                <h2 className="text-lg text-luxury-text mb-4">Add New Product</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input type="text" placeholder="Product name" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <input type="text" placeholder="Category" value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <input type="number" placeholder="Base price" value={newProduct.basePrice} onChange={(e) => setNewProduct({...newProduct, basePrice: parseFloat(e.target.value)})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <input type="number" placeholder="Measurement charge" value={newProduct.measurementCharge} onChange={(e) => setNewProduct({...newProduct, measurementCharge: parseFloat(e.target.value)})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <input type="number" placeholder="Embroidery charge" value={newProduct.embroideryCharge} onChange={(e) => setNewProduct({...newProduct, embroideryCharge: parseFloat(e.target.value)})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <button onClick={handleAddProduct} className="bg-luxury-accent text-luxury-bg p-2 text-xs uppercase">Add Product</button>
                </div>
              </div>

              <div className="glass-panel p-6">
                <h2 className="text-lg text-luxury-text mb-4">Products ({products.length})</h2>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {products.map(prod => (
                    <div key={prod.id} className="flex justify-between items-center p-3 border border-luxury-border">
                      <div className="flex-1">
                        <p className="text-sm text-luxury-text">{prod.name}</p>
                        <p className="text-xs text-luxury-muted">₹{(prod.basePrice || 0).toLocaleString()} | {prod.category}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingProduct(prod)} className="text-xs underline">Edit</button>
                        <button onClick={() => handleDeleteProduct(prod.id)} className="text-xs underline text-destructive">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {editingProduct && (
                <div className="glass-panel p-6">
                  <h2 className="text-lg text-luxury-text mb-4">Edit Product</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input type="text" value={editingProduct.name} onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                    <input type="number" value={editingProduct.basePrice} onChange={(e) => setEditingProduct({...editingProduct, basePrice: parseFloat(e.target.value)})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                    <input type="number" value={editingProduct.measurementCharge} onChange={(e) => setEditingProduct({...editingProduct, measurementCharge: parseFloat(e.target.value)})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                    <input type="number" value={editingProduct.embroideryCharge} onChange={(e) => setEditingProduct({...editingProduct, embroideryCharge: parseFloat(e.target.value)})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                    <button onClick={() => handleUpdateProduct(editingProduct.id)} className="bg-luxury-accent text-luxury-bg p-2 text-xs uppercase">Save</button>
                    <button onClick={() => setEditingProduct(null)} className="bg-luxury-muted text-luxury-bg p-2 text-xs uppercase">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Collections Tab */}
          {activeTab === 'collections' && (
            <div className="space-y-6">
              <div className="glass-panel p-6">
                <h2 className="text-lg text-luxury-text mb-4">Create Collection</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input type="text" placeholder="Collection name" value={newCollection.name} onChange={(e) => setNewCollection({...newCollection, name: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <button onClick={handleAddCollection} className="bg-luxury-accent text-luxury-bg p-2 text-xs uppercase">Add Collection</button>
                </div>
              </div>

              <div className="glass-panel p-6">
                <h2 className="text-lg text-luxury-text mb-4">Collections ({collections.length})</h2>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {collections.map(coll => (
                    <div key={coll.id} className="flex justify-between items-center p-3 border border-luxury-border">
                      <div>
                        <p className="text-sm text-luxury-text">{coll.name}</p>
                        <p className="text-xs text-luxury-muted">{coll.visible ? 'Visible' : 'Hidden'}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingCollection(coll)} className="text-xs underline">Edit</button>
                        <button onClick={() => handleDeleteCollection(coll.id)} className="text-xs underline text-destructive">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {editingCollection && (
                <div className="glass-panel p-6">
                  <h2 className="text-lg text-luxury-text mb-4">Edit Collection</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input type="text" value={editingCollection.name} onChange={(e) => setEditingCollection({...editingCollection, name: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                    <label className="flex items-center gap-2 text-sm text-luxury-muted">
                      <input type="checkbox" checked={editingCollection.visible} onChange={(e) => setEditingCollection({...editingCollection, visible: e.target.checked})} />
                      Visible
                    </label>
                    <button onClick={() => handleUpdateCollection(editingCollection.id)} className="bg-luxury-accent text-luxury-bg p-2 text-xs uppercase">Save</button>
                    <button onClick={() => setEditingCollection(null)} className="bg-luxury-muted text-luxury-bg p-2 text-xs uppercase">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Offers Tab */}
          {activeTab === 'offers' && (
            <div className="space-y-6">
              <div className="glass-panel p-6">
                <h2 className="text-lg text-luxury-text mb-4">Create Offer</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <select value={newOffer.type} onChange={(e) => setNewOffer({...newOffer, type: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text">
                    <option value="percentage">Percentage</option>
                    <option value="flat">Flat Amount</option>
                  </select>
                  <input type="number" placeholder="Discount value" value={newOffer.value} onChange={(e) => setNewOffer({...newOffer, value: parseFloat(e.target.value)})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <select value={newOffer.appliesTo} onChange={(e) => setNewOffer({...newOffer, appliesTo: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text">
                    <option value="all">All Products</option>
                    <option value="product">Specific Product</option>
                    <option value="collection">Specific Collection</option>
                  </select>
                  <input type="date" value={newOffer.startDate} onChange={(e) => setNewOffer({...newOffer, startDate: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <input type="date" value={newOffer.endDate} onChange={(e) => setNewOffer({...newOffer, endDate: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                  <button onClick={handleAddOffer} className="bg-luxury-accent text-luxury-bg p-2 text-xs uppercase">Add Offer</button>
                </div>
              </div>

              <div className="glass-panel p-6">
                <h2 className="text-lg text-luxury-text mb-4">Active Offers ({offers.length})</h2>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {offers.map(offer => (
                    <div key={offer.id} className="flex justify-between items-center p-3 border border-luxury-border">
                      <div className="flex-1">
                        <p className="text-sm text-luxury-text">{offer.type === 'percentage' ? `${offer.value}%` : `₹${offer.value}`} off</p>
                        <p className="text-xs text-luxury-muted">{new Date(offer.startDate).toLocaleDateString()} - {new Date(offer.endDate).toLocaleDateString()}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingOffer(offer)} className="text-xs underline">Edit</button>
                        <button onClick={() => handleDeleteOffer(offer.id)} className="text-xs underline text-destructive">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {editingOffer && (
                <div className="glass-panel p-6">
                  <h2 className="text-lg text-luxury-text mb-4">Edit Offer</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input type="number" value={editingOffer.value} onChange={(e) => setEditingOffer({...editingOffer, value: parseFloat(e.target.value)})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                    <input type="date" value={editingOffer.startDate} onChange={(e) => setEditingOffer({...editingOffer, startDate: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                    <input type="date" value={editingOffer.endDate} onChange={(e) => setEditingOffer({...editingOffer, endDate: e.target.value})} className="bg-transparent border border-luxury-border p-2 text-sm text-luxury-text" />
                    <button onClick={() => handleUpdateOffer(editingOffer.id)} className="bg-luxury-accent text-luxury-bg p-2 text-xs uppercase">Save</button>
                    <button onClick={() => setEditingOffer(null)} className="bg-luxury-muted text-luxury-bg p-2 text-xs uppercase">Cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="glass-panel p-6">
              <h2 className="text-lg text-luxury-text mb-4">Users ({users.length})</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-xs text-luxury-muted border-b border-luxury-border">
                      <th className="py-2">Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id} className="border-b border-luxury-border">
                        <td className="py-3">{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.role}</td>
                        <td>
                          <button onClick={() => handlePasswordChange(u.id)} className="text-xs underline">Change Password</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
