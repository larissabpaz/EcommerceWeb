export interface ProductResponse {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  stockQuantity: number;
  createdAt: string;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  category: string;
  price: number;
  stockQuantity: number;
}

export type UpdateProductRequest = CreateProductRequest;

export interface ProductFilterParams {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sortBy?: 'name' | 'price' | 'newest';
  sortDescending?: boolean;
  pageNumber?: number;
  pageSize?: number;
}
