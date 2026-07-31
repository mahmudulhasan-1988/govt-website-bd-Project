import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const PRESET_AVATARS = [
  { id: 1, name: 'Traveler Man', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
  { id: 2, name: 'Explorer Woman', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80' },
  { id: 3, name: 'Tourist Guy', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80' },
  { id: 4, name: 'Adventure Woman', url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80' },
  { id: 5, name: 'Local Guide', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tourism_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [initialMode, setInitialMode] = useState('login'); // 'login' | 'register'

  useEffect(() => {
    if (user) {
      localStorage.setItem('tourism_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('tourism_user');
    }
  }, [user]);

  const openAuthModal = (mode = 'login') => {
    setInitialMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  const registerUser = ({ name, email, avatar, password }) => {
    const newUser = {
      id: Date.now().toString(),
      name: name || 'Tourist Traveler',
      email: email || 'user@example.com',
      avatar: avatar || PRESET_AVATARS[0].url,
      role: 'Verified Tourist',
    };
    setUser(newUser);
    closeAuthModal();
    return newUser;
  };

  const loginUser = ({ email, password }) => {
    const loggedInUser = {
      id: Date.now().toString(),
      name: email ? email.split('@')[0] : 'Tourist Member',
      email: email || 'tourist@gov.bd',
      avatar: PRESET_AVATARS[0].url,
      role: 'Verified Tourist',
    };
    setUser(loggedInUser);
    closeAuthModal();
    return loggedInUser;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authModalOpen,
        initialMode,
        openAuthModal,
        closeAuthModal,
        registerUser,
        loginUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
