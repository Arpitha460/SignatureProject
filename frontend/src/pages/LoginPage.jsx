import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        const newUser = await register({ name, email, phone, password });
        if (newUser.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
        return;
      }
      const user = await login({ email, password });
      if (user.role === 'admin') navigate('/admin');
      else navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-luxury-bg">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-md mx-auto glass-panel p-8">
            <h2 className="text-2xl text-luxury-text mb-4">{isRegister ? 'Create Account' : 'Sign In'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full p-3 bg-transparent border border-luxury-border"
                />
              )}
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full p-3 bg-transparent border border-luxury-border"
                type="email"
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full p-3 bg-transparent border border-luxury-border"
                type="password"
              />
              {isRegister && (
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone"
                  className="w-full p-3 bg-transparent border border-luxury-border"
                />
              )}

              {error && <p className="text-destructive text-sm">{error}</p>}

              <button className="w-full py-3 bg-luxury-accent text-luxury-bg">{isRegister ? 'Register' : 'Login'}</button>

              <div className="text-sm text-luxury-muted text-center">
                <button type="button" onClick={() => setIsRegister(!isRegister)} className="underline">
                  {isRegister ? 'Already have an account? Sign in' : "Don't have an account? Register"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LoginPage;
