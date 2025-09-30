export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface SelectedCustomization {
    id: string;
    name: string;
    price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: 'Burger' | 'Side' | 'Drink';
  customizationOptions?: {
    title: string;
    options: CustomizationOption[];
  };
}

export interface CartItem extends Product {
    instanceId: string; // Unique ID for this specific item instance in the cart
    quantity: number;
    customizations: SelectedCustomization[];
    customizedPrice: number;
}

export interface Order {
    id: string;
    items: CartItem[];
    total: string;
    date: string;
}

export interface User {
  email: string;
  password?: string; // Password is used for registration/login but not stored in active state
  profilePhoto: string;
  address: string;
  phone: string;
}

export interface Reward {
    type: 'burger';
    count: number;
    goal: number;
}