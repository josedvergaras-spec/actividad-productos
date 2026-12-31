export interface Product {
  id: number;
  name: string;
  category: string;
  description: string | null;
  price: number | string;
  stock: number;
  created_at: string;
  updated_at: string;
}

export interface ProductPayload {
  name: string;
  category: string;
  description: string | null;
  price: number;
  stock: number;
}
