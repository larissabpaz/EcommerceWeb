import { ShoppingCart, PackageCheck, PackageX } from 'lucide-react';
import type { ProductResponse } from '../types/product.types';
import { formatCurrency } from '../../../shared/utils/formatters';
import { Button } from '../../../shared/components/Button';

interface ProductCardProps {
  product: ProductResponse;
  onAddToCart: (product: ProductResponse) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const outOfStock = product.stockQuantity <= 0;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
            {product.category}
          </span>

          {outOfStock ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-600">
              <PackageX className="h-3.5 w-3.5" /> Esgotado
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-700">
              <PackageCheck className="h-3.5 w-3.5" /> {product.stockQuantity} un.
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-slate-900 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-slate-600 line-clamp-2 min-h-[2.5rem]">{product.description}</p>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <span className="text-lg font-bold text-slate-900">{formatCurrency(product.price)}</span>
        <Button
          disabled={outOfStock}
          onClick={() => onAddToCart(product)}
          className="px-3 py-1.5 text-xs"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          {outOfStock ? 'Indisponível' : 'Adicionar'}
        </Button>
      </div>
    </div>
  );
}
