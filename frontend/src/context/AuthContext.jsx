import React, { createContext, useContext, useEffect, useState } from 'react';
import { getUsers, saveUsers, ensureDefaultAdmin, getCurrentUser, setCurrentUser } from '@/lib/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setUserState] = useState(null);

  useEffect(() => {
    ensureDefaultAdmin();
    setUsers(getUsers());
    setUserState(getCurrentUser());
  }, []);

  useEffect(() => {
    saveUsers(users);
  }, [users]);

  const register = ({ name, email, phone, password }) => {
    const existing = users.find(u => u.email === email);
    if (existing) throw new Error('User already exists');
    const newUser = { id: `u-${Date.now()}`, name, email, phone, password, role: 'customer' };
    const next = [newUser, ...users];
    setUsers(next);
    setCurrentUser(newUser);
    setUserState(newUser);
    return newUser;
  };

  const login = ({ email, password }) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid credentials');
    setCurrentUser(user);
    setUserState(user);
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
    setUserState(null);
  };

  const updatePassword = (userId, newPassword) => {
    const updated = users.map(u => (u.id === userId ? { ...u, password: newPassword } : u));
    setUsers(updated);
    if (currentUser && currentUser.id === userId) {
      const updatedUser = { ...currentUser, password: newPassword };
      setCurrentUser(updatedUser);
      setUserState(updatedUser);
    }
  };

  const value = {
    users,
    currentUser,
    register,
    login,
    logout,
    updatePassword,
    setUsers,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export default AuthContext;
