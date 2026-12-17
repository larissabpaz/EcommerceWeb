import { Search, RotateCcw } from 'lucide-react';
import type { ProductFilterParams } from '../types/product.types';

interface ProductFiltersProps {
  filters: ProductFilterParams;
  onChange: (next: ProductFilterParams) => void;
  onReset: () => void;
}

export function ProductFilters({ filters, onChange, onReset }: ProductFiltersProps) {
  const update = (patch: Partial<ProductFilterParams>) =>
    onChange({ ...filters, ...patch, pageNumber: 1 });

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Busca por nome */}
        <div className="relative lg:col-span-2">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar produto..."
            value={filters.search ?? ''}
            onChange={(e) => update({ search: e.target.value })}
            className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        {/* Categoria */}
        <select
          value={filters.category ?? ''}
          onChange={(e) => update({ category: e.target.value || undefined })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 bg-white"
        >
          <option value="">Todas as categorias</option>
          <option value="Notebooks">Notebooks</option>
          <option value="Periféricos">Periféricos</option>
          <option value="Monitores">Monitores</option>
          <option value="Áudio">Áudio</option>
        </select>

        {/* Preço Mínimo e Máximo */}
        <div className="flex gap-2">
          <input
            type="number"
            min={0}
            placeholder="Preço mín."
            value={filters.minPrice ?? ''}
            onChange={(e) =>
              update({ minPrice: e.target.value ? Number(e.target.value) : undefined })
            }
            className="w-1/2 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
          />
          <input
            type="number"
            min={0}
            placeholder="Preço máx."
            value={filters.maxPrice ?? ''}
            onChange={(e) =>
              update({ maxPrice: e.target.value ? Number(e.target.value) : undefined })
            }
            className="w-1/2 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        {/* Ordenação */}
        <select
          value={`${filters.sortBy ?? 'name'}-${filters.sortDescending ? 'desc' : 'asc'}`}
          onChange={(e) => {
            const [sortBy, dir] = e.target.value.split('-') as [
              ProductFilterParams['sortBy'],
              'asc' | 'desc',
            ];
            update({ sortBy, sortDescending: dir === 'desc' });
          }}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 bg-white"
        >
          <option value="name-asc">Nome (A → Z)</option>
          <option value="name-desc">Nome (Z → A)</option>
          <option value="price-asc">Menor Preço</option>
          <option value="price-desc">Maior Preço</option>
          <option value="newest-desc">Mais Recentes</option>
        </select>
      </div>

      {/* Filtro InStockOnly + Limpar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
        <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={Boolean(filters.inStockOnly)}
            onChange={(e) => update({ inStockOnly: e.target.checked || undefined })}
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          Mostrar apenas produtos em estoque
        </label>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Limpar filtros
        </button>
      </div>
    </div>
  );
}
