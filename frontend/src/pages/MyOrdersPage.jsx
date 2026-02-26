import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/context/AuthContext';
import { getOrders } from '@/lib/storage';

const MyOrdersPage = () => {
  const { currentUser } = useAuth();
  const orders = getOrders().filter(o => o.shippingInfo?.email === currentUser?.email);

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-luxury-bg">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl text-luxury-text mb-6">My Orders</h2>
          <div className="space-y-4">
            {orders.length === 0 && <p className="text-luxury-muted">You have no orders yet.</p>}
            {orders.map(order => (
              <div key={order.orderId} className="glass-panel p-4">
                <div className="flex justify-between">
                  <div>
                    <p className="text-sm text-luxury-text">{order.orderId}</p>
                    <p className="text-xs text-luxury-muted">{new Date(order.timestamp).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-luxury-text">₹{(order.total || 0).toLocaleString()}</p>
                    <p className="text-xs text-luxury-muted">{order.status}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MyOrdersPage;
