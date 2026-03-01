import { ProductCategory } from './product';

export interface CatalogProduct {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  color: string;
  image: string;
  price: number;
  url: string;
  size?: string;
}
