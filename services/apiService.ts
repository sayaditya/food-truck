import type { User, Product, Order, CartItem } from '../types';
import { MENU_ITEMS_MOCK } from '../constants.mock';

// In a real app, this would be your actual API domain.
const BASE_URL = '/api';

// --- Helper Functions ---

const getToken = (): string | null => {
  // In a real app, this would get the token from a secure cookie or state manager.
  // For the mock, we'll simulate it based on the in-memory session.
  return loggedInUserEmail ? 'mock_token_123' : null;
};

const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // NOTE: This fetch will fail in this environment as there is no backend.
  // This code is the blueprint for connecting to a real API.
  try {
    const response = await fetch(BASE_URL + endpoint, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
      throw new Error(errorData.message || 'API request failed');
    }
    // Handle cases where the response might be empty (e.g., logout)
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
        return response.json();
    }
    return {};

  } catch (error) {
     // This is a MOCK implementation to prevent the app from crashing.
     // In a real environment, the actual fetch would run.
    console.warn(`API call to ${BASE_URL}${endpoint} was mocked. Error:`, error.message);
    return mockApi(endpoint, options);
  }
};

// --- API Functions ---

export const fetchMenu = (): Promise<Product[]> => {
  return apiFetch('/menu');
};

export const login = (email: string, password?: string): Promise<{ token: string; user: User; orders: Order[] }> => {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
};

export const register = (user: User): Promise<{ token: string; user: User; orders: Order[] }> => {
    return apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify(user),
    });
};

export const logout = (): Promise<void> => {
    return apiFetch('/auth/logout', { method: 'POST' });
};

export const getMe = (): Promise<{user: User, orders: Order[]}> => {
    return apiFetch('/users/me');
};

export const updateProfile = (user: User): Promise<User> => {
    return apiFetch('/users/me', {
        method: 'PUT',
        body: JSON.stringify(user),
    });
};

export const getOrders = (): Promise<Order[]> => {
    return apiFetch('/orders');
};

export const createOrder = (orderData: { items: CartItem[], total: string }): Promise<Order> => {
    return apiFetch('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
    });
};


// --- MOCK API IMPLEMENTATION ---
// This part simulates a backend with in-memory storage.
// It is used because real API calls will fail in this environment.

let mockUsers: { [email: string]: User } = {};
let mockOrders: { [email: string]: Order[] } = {};
let loggedInUserEmail: string | null = null;

const mockApi = (endpoint: string, options: RequestInit = {}) => {
    console.log(`MOCKING API for: ${options.method || 'GET'} ${endpoint}`);
    const body = options.body ? JSON.parse(options.body as string) : {};

    return new Promise((resolve, reject) => {
        setTimeout(() => { // Simulate network latency
            try {
                switch(true) {
                    case endpoint === '/menu':
                        return resolve(MENU_ITEMS_MOCK);
                    
                    case endpoint === '/auth/login': {
                        const user = mockUsers[body.email];
                        if (user && user.password === body.password) {
                            loggedInUserEmail = user.email;
                            const { password, ...userWithoutPassword } = user;
                            const orders = mockOrders[loggedInUserEmail] || [];
                            return resolve({ token: 'mock_token_123', user: userWithoutPassword, orders });
                        }
                        return reject(new Error('Invalid credentials. Please try again.'));
                    }

                    case endpoint === '/auth/register': {
                         if (mockUsers[body.email]) {
                             return reject(new Error('An account with this email already exists.'));
                         }
                         const newUser: User = {
                           email: body.email,
                           password: body.password,
                           profilePhoto: body.profilePhoto || `https://i.pravatar.cc/150?u=${body.email}`,
                           address: body.address || '',
                           phone: body.phone || '',
                         };

                         if (!newUser.password) {
                            return reject(new Error('Password is required for registration.'));
                         }
                         
                         mockUsers[newUser.email] = newUser;
                         loggedInUserEmail = newUser.email;
                         const { password, ...userWithoutPassword } = newUser;
                         // A new user always has an empty order history
                         const orders: Order[] = [];
                         mockOrders[loggedInUserEmail] = orders;

                         return resolve({ token: 'mock_token_123', user: userWithoutPassword, orders });
                    }

                    case endpoint === '/auth/logout' && options.method === 'POST': {
                        loggedInUserEmail = null;
                        return resolve({});
                    }

                    case endpoint === '/users/me': {
                        if (!loggedInUserEmail) return reject(new Error('Not authenticated'));
                        const currentUser = mockUsers[loggedInUserEmail];
                        const { password, ...userWithoutPassword } = currentUser;

                        if(options.method === 'PUT') { // Handle profile update
                            const updatedUser = { ...currentUser, ...body };
                            mockUsers[loggedInUserEmail] = updatedUser;
                            const { password: pw, ...updatedUserWithoutPw } = updatedUser;
                            return resolve(updatedUserWithoutPw);
                        }
                        
                        // For GET /users/me, return the user and their orders
                        const orders = mockOrders[loggedInUserEmail] || [];
                        return resolve({ user: userWithoutPassword, orders });
                    }

                    case endpoint === '/orders' && options.method === 'POST': {
                        if (!loggedInUserEmail) return reject(new Error('Not authenticated'));
                        const newOrder: Order = {
                            ...body,
                            id: Math.random().toString(36).substring(2, 8).toUpperCase(),
                            date: new Date().toLocaleString(),
                        };
                        if (!mockOrders[loggedInUserEmail]) {
                            mockOrders[loggedInUserEmail] = [];
                        }
                        mockOrders[loggedInUserEmail].unshift(newOrder);
                        return resolve(newOrder);
                    }
                    
                    case endpoint === '/orders': { // This is now just for creating orders
                        if (!loggedInUserEmail) return reject(new Error('Not authenticated'));
                        return resolve(mockOrders[loggedInUserEmail] || []);
                    }

                    default:
                        return reject(new Error(`No mock implemented for ${endpoint}`));
                }
            } catch (e) {
                return reject(e);
            }
        }, 50);
    });
};