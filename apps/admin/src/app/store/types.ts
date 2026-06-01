export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
};

export type Order = {
  id: string;
  date: string;
  customer: string;
  email: string;
  items: string;
  total: number;
  status: string;
};