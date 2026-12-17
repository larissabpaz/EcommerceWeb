import { httpClient } from '../../../shared/api/httpClient';
import type { PagedResult } from '../../../shared/types/api.types';
import type {
  CreateProductRequest,
  ProductFilterParams,
  ProductResponse,
  UpdateProductRequest,
} from '../types/product.types';

export const productService = {
  getAll: async (params: ProductFilterParams): Promise<PagedResult<ProductResponse>> => {
    // Remove chaves vazias para não sujar a query string
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== '' && value !== undefined && value !== null)
    );
    const { data } = await httpClient.get<PagedResult<ProductResponse>>('/api/Products', {
      params: cleanParams,
    });
    return data;
  },

  getById: async (id: string): Promise<ProductResponse> => {
    const { data } = await httpClient.get<ProductResponse>(`/api/Products/${id}`);
    return data;
  },

  create: async (payload: CreateProductRequest): Promise<ProductResponse> => {
    const { data } = await httpClient.post<ProductResponse>('/api/Products', payload);
    return data;
  },

  update: async (id: string, payload: UpdateProductRequest): Promise<void> => {
    await httpClient.put(`/api/Products/${id}`, payload);
  },

  delete: async (id: string): Promise<void> => {
    await httpClient.delete(`/api/Products/${id}`);
  },
};
