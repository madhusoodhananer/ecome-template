import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => void;
}

// Mock user database (in production, this would be an API call)
const mockUsers: Array<{ email: string; password: string; user: User }> = [
  {
    email: 'demo@example.com',
    password: 'demo123',
    user: {
      id: '1',
      email: 'demo@example.com',
      name: 'Demo User',
      phone: '+91 9876543210',
      address: '123 Main Street',
      city: 'Mumbai',
      zipCode: '400001',
    },
  },
  {
    email: 'admin@example.com',
    password: 'admin123',
    user: {
      id: '2',
      email: 'admin@example.com',
      name: 'Admin User',
      phone: '+91 9876543211',
      address: '456 Admin Avenue',
      city: 'Delhi',
      zipCode: '110001',
    },
  },
  {
    email: 'user@example.com',
    password: 'user123',
    user: {
      id: '3',
      email: 'user@example.com',
      name: 'Test User',
      phone: '+91 9876543212',
      address: '789 Test Road',
      city: 'Bangalore',
      zipCode: '560001',
    },
  },
  {
    email: 'john@example.com',
    password: 'john123',
    user: {
      id: '4',
      email: 'john@example.com',
      name: 'John Doe',
      phone: '+91 9876543213',
      address: '321 User Street',
      city: 'Chennai',
      zipCode: '600001',
    },
  },
];

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        const foundUser = mockUsers.find(
          (u) => u.email === email && u.password === password
        );

        if (foundUser) {
          set({
            user: foundUser.user,
            isAuthenticated: true,
          });
          return true;
        }

        return false;
      },

      signup: async (name: string, email: string, password: string) => {
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Check if user already exists
        const existingUser = mockUsers.find((u) => u.email === email);
        if (existingUser) {
          return false; // User already exists
        }

        // Create new user
        const newUser: User = {
          id: Date.now().toString(),
          email,
          name,
        };

        mockUsers.push({
          email,
          password,
          user: newUser,
        });

        set({
          user: newUser,
          isAuthenticated: true,
        });

        return true;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      updateProfile: (userData: Partial<User>) => {
        set((state) => {
          if (state.user) {
            return {
              user: { ...state.user, ...userData },
            };
          }
          return state;
        });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);

