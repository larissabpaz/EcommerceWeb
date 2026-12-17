import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CartProvider,  } from './CartContext';
import type { ProductResponse } from '../../products/types/product.types';
import { useCart } from './useCart';

const mockProduct: ProductResponse = {
  id: '123',
  name: 'Notebook Pro',
  description: 'Teste',
  category: 'Notebooks',
  price: 5000,
  stockQuantity: 2,
  createdAt: new Date().toISOString(),
};

describe('CartContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('deve adicionar itens, calcular o total e respeitar o limite de estoque', () => {
    const { result } = renderHook(() => useCart(), { wrapper: CartProvider });

    act(() => {
      result.current.addItem(mockProduct);
      result.current.addItem(mockProduct);
      result.current.addItem(mockProduct); // 3ª tentativa deve ser bloqueada pelo estoque (2)
    });

    expect(result.current.totalItems).toBe(2);
    expect(result.current.totalAmount).toBe(10000);
  });
});
