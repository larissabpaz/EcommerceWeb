import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productService } from '../services/productService';
import type {
  CreateProductRequest,
  ProductFilterParams,
  UpdateProductRequest,
} from '../types/product.types';

const PRODUCTS_QUERY_KEY = 'products';

export function useProducts(filters: ProductFilterParams) {
  return useQuery({
    queryKey: [PRODUCTS_QUERY_KEY, filters],
    queryFn: () => productService.getAll(filters),
    placeholderData: (previousData) => previousData,
  });
}

export function useProductMutations() {
  const queryClient = useQueryClient();

  const invalidateProducts = () =>
    queryClient.invalidateQueries({ queryKey: [PRODUCTS_QUERY_KEY] });

  const createMutation = useMutation({
    mutationFn: (payload: CreateProductRequest) => productService.create(payload),
    onSuccess: invalidateProducts,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateProductRequest }) =>
      productService.update(id, payload),
    onSuccess: invalidateProducts,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => productService.delete(id),
    onSuccess: invalidateProducts,
  });

  return { createMutation, updateMutation, deleteMutation };
}
