import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { CreateProductRequest, ProductResponse } from '../types/product.types';
import { Input } from '../../../shared/components/Input';
import { Button } from '../../../shared/components/Button';
import { getApiErrorMessage } from '../../../shared/api/httpClient';

interface ProductFormModalProps {
  initialProduct?: ProductResponse | null;
  onSubmit: (payload: CreateProductRequest) => Promise<unknown>;
  onClose: () => void;
}

export function ProductFormModal({ initialProduct, onSubmit, onClose }: ProductFormModalProps) {
  const [name, setName] = useState(initialProduct?.name ?? '');
  const [description, setDescription] = useState(initialProduct?.description ?? '');
  const [category, setCategory] = useState(initialProduct?.category ?? 'Periféricos');
  const [price, setPrice] = useState(initialProduct?.price.toString() ?? '');
  const [stockQuantity, setStockQuantity] = useState(
    initialProduct?.stockQuantity.toString() ?? '10'
  );
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await onSubmit({
        name,
        description,
        category,
        price: Number(price),
        stockQuantity: Number(stockQuantity),
      });
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">
            {initialProduct ? 'Editar Produto' : 'Novo Produto'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
          {error && (
            <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200">
              {error}
            </div>
          )}

          <Input
            label="Nome"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex.: Teclado Mecânico RGB"
          />

          <Input
            label="Descrição"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Especificações técnicas do produto"
          />

          <Input
            label="Categoria"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Ex.: Periféricos, Notebooks, Monitores"
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Preço (R$)"
              type="number"
              step="0.01"
              min="0.01"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <Input
              label="Estoque"
              type="number"
              min="0"
              required
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
            />
          </div>

          <div className="mt-3 flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" isLoading={isLoading}>
              {initialProduct ? 'Salvar Alterações' : 'Cadastrar Produto'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
