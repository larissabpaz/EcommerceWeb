import { useState } from 'react';
import { useProducts } from '../features/products/hooks/useProducts';
import { ProductFilters } from '../features/products/components/ProductFilters';
import { ProductCard } from '../features/products/components/ProductCard';
import { Pagination } from '../shared/components/Pagination';
import { useDebounce } from '../shared/hooks/useDebounce';
import type { ProductFilterParams } from '../features/products/types/product.types';
import { useToast } from '../shared/components/ToastProvider';
import { useCart } from '../features/orders/context/useCart';

const INITIAL_FILTERS: ProductFilterParams = {
  search: '',
  sortBy: 'name',
  sortDescending: false,
  pageNumber: 1,
  pageSize: 8,
};

export function StorePage() {
  const [filters, setFilters] = useState<ProductFilterParams>(INITIAL_FILTERS);
  const debouncedSearch = useDebounce(filters.search, 400);
  const { addItem } = useCart();
  const { showToast } = useToast();

  const { data, isLoading, isError } = useProducts({
    ...filters,
    search: debouncedSearch,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Catálogo de Produtos</h1>
        <p className="text-sm text-slate-500">Explore nossos produtos e monte seu pedido em tempo real.</p>
      </div>

      <ProductFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
      />

      {isLoading && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-56 animate-pulse rounded-xl bg-slate-200" />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">
          Não foi possível carregar os produtos. Verifique se a API .NET está rodando em https://localhost:7209.
        </div>
      )}

      {data && data.items.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Nenhum produto encontrado com os filtros selecionados.
        </div>
      )}

      {data && data.items.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(p) => {
                  addItem(p);
                  showToast(`${p.name} adicionado ao carrinho!`);
                }}
              />
            ))}
          </div>

          <Pagination
            pageNumber={data.pageNumber}
            totalPages={data.totalPages}
            hasPreviousPage={data.hasPreviousPage}
            hasNextPage={data.hasNextPage}
            onPageChange={(pageNumber) => setFilters((prev) => ({ ...prev, pageNumber }))}
          />
        </>
      )}
    </div>
  );
}
