import { create } from 'zustand';

interface AuthState {
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

export const useAuth = create<AuthState>((set, get) => ({
  token: localStorage.getItem('jwt_token') || null,
  
  setToken: (token: string | null) => {
    if (token) {
      localStorage.setItem('jwt_token', token);
    } else {
      localStorage.removeItem('jwt_token');
    }
    set({ token });
  },
  
  logout: () => {
    localStorage.removeItem('jwt_token');
    set({ token: null });
  },

  isAuthenticated: () => !!get().token
}));
