export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  image: string;
  category: string;
  options: string[];
  isNew: boolean;
  isBestSeller: boolean;
  isHidden: boolean;
  order: number;
}
