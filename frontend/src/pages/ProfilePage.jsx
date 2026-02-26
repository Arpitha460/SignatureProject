import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/context/AuthContext';

const ProfilePage = () => {
  const { currentUser, updatePassword } = useAuth();
  const [newPassword, setNewPassword] = useState('');

  if (!currentUser) return null;

  const handleChange = () => {
    if (!newPassword) return alert('Enter password');
    updatePassword(currentUser.id, newPassword);
    setNewPassword('');
    alert('Password updated');
  };

  return (
    <div className="min-h-screen bg-luxury-bg">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="glass-panel p-8">
            <h2 className="text-2xl text-luxury-text mb-4">Profile</h2>
            <p className="text-sm text-luxury-muted">Name: <strong className="text-luxury-text">{currentUser.name}</strong></p>
            <p className="text-sm text-luxury-muted">Email: <strong className="text-luxury-text">{currentUser.email}</strong></p>
            <p className="text-sm text-luxury-muted mb-6">Phone: <strong className="text-luxury-text">{currentUser.phone}</strong></p>

            <div className="mt-4">
              <label className="text-xs text-luxury-muted">Change Password</label>
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full p-3 bg-transparent border border-luxury-border mt-2" />
              <button onClick={handleChange} className="mt-3 bg-luxury-accent px-4 py-2 text-luxury-bg">Change</button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
