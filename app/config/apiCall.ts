import { api } from '@/app/config/api';
import { Product } from '@/app/utils/types';

export const productsApi = {
  fetchProducts: () => api.get<Product[]>('/products', { next: { revalidate: 3600 } }),
  fetchProductById: (id: string | number) => api.get<Product>(`/products/${id}`, { next: { revalidate: 3600 } }),
  fetchCategories: () => api.get<string[]>('/products/categories', { next: { revalidate: 86400 } }),
};
