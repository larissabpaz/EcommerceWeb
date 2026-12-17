import { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useOrderMutations } from '../hooks/useOrders';
import { useAuth } from '../../auth/hooks/useAuth';
import { formatCurrency } from '../../../shared/utils/formatters';
import { Button } from '../../../shared/components/Button';
import { getApiErrorMessage } from '../../../shared/api/httpClient';
import { useToast } from '../../../shared/components/ToastProvider';
import { useCart } from '../context/useCart';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, totalAmount, updateQuantity, removeItem, clearCart } = useCart();
  const { createOrderMutation } = useOrderMutations();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const { showToast } = useToast();

  if (!isOpen) return null;

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      onClose();
      navigate('/login');
      return;
    }

    setError('');
    try {
      await createOrderMutation.mutateAsync({
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
      });
      clearCart();
      showToast('Pedido realizado com sucesso!');
      onClose();
      navigate('/my-orders');
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <ShoppingBag className="h-5 w-5 text-indigo-600" />
            Meu Carrinho
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {error && (
            <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200">
              {error}
            </div>
          )}

          {items.length === 0 ? (
            <p className="text-center text-sm text-slate-500 py-12">Seu carrinho está vazio.</p>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 truncate">{product.name}</p>
                  <p className="text-xs text-slate-500">
                    {formatCurrency(product.price)} × {quantity}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="rounded border border-slate-200 p-1 hover:bg-slate-100 cursor-pointer"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-6 text-center text-xs font-medium">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stockQuantity}
                    className="rounded border border-slate-200 p-1 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="ml-1 text-rose-500 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-200 p-5 space-y-3 bg-slate-50">
            <div className="flex items-center justify-between text-base font-bold text-slate-900">
              <span>Total</span>
              <span>{formatCurrency(totalAmount)}</span>
            </div>
            <Button
              onClick={handleCheckout}
              isLoading={createOrderMutation.isPending}
              className="w-full"
            >
              {isAuthenticated ? 'Finalizar Pedido' : 'Fazer Login para Comprar'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
