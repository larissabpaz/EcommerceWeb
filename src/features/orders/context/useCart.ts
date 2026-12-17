import { useContext } from 'react';
import { CartContext } from './cartContextInstance';

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser utilizado dentro de um CartProvider');
  return context;
}
