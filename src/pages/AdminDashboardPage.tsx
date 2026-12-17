import { useState } from 'react';
import { Plus, Pencil, Trash2, Send } from 'lucide-react';
import { useProducts, useProductMutations } from '../features/products/hooks/useProducts';
import { ProductFormModal } from '../features/products/components/ProductFormModal';
import { useOrderMutations } from '../features/orders/hooks/useOrders';
import { OrderStatus, type OrderStatusCode } from '../features/orders/types/order.types';
import { formatCurrency } from '../shared/utils/formatters';
import { Button } from '../shared/components/Button';
import { Pagination } from '../shared/components/Pagination';
import { getApiErrorMessage } from '../shared/api/httpClient';
import type { ProductResponse } from '../features/products/types/product.types';
import { useToast } from '../shared/components/ToastProvider';

export function AdminDashboardPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductResponse | null>(null);

  // Estado para disparar atualização de status de pedido (testando SignalR ao vivo)
  const [orderIdInput, setOrderIdInput] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<OrderStatusCode>(OrderStatus.Shipped);
  const [statusFeedback, setStatusFeedback] = useState('');

  const { data } = useProducts({ pageNumber, pageSize: 10, sortBy: 'newest', sortDescending: true });
  const { createMutation, updateMutation, deleteMutation } = useProductMutations();
  const { updateStatusMutation } = useOrderMutations();
  const { showToast } = useToast();

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: ProductResponse) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja realmente excluir este produto?')) return;
    await deleteMutation.mutateAsync(id);
    showToast('Produto excluído!');
  };

  const handleUpdateOrderStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusFeedback('');
    try {
      await updateStatusMutation.mutateAsync({
        orderId: orderIdInput.trim(),
        status: selectedStatus,
      });
      setStatusFeedback('Status atualizado! Notificação enviada via SignalR para o cliente.');
      setOrderIdInput('');
    } catch (err) {
      setStatusFeedback(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-8">
      {/* Seção 1: Atualizar Status de Pedido (Dispara SignalR) */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
        <h2 className="text-base font-semibold text-slate-900">
          Atualizar Status de Pedido (Disparo SignalR)
        </h2>
        <form onSubmit={handleUpdateOrderStatus} className="flex flex-wrap gap-3">
          <input
            type="text"
            required
            placeholder="Cole o GUID completo do pedido..."
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            className="flex-1 min-w-[260px] rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono outline-none focus:border-indigo-500"
          />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(Number(e.target.value) as OrderStatusCode)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white outline-none focus:border-indigo-500"
          >
            <option value={OrderStatus.Paid}>Pago</option>
            <option value={OrderStatus.Shipped}>Enviado</option>
            <option value={OrderStatus.Delivered}>Entregue</option>
            <option value={OrderStatus.Cancelled}>Cancelado</option>
          </select>
          <Button type="submit" isLoading={updateStatusMutation.isPending}>
            <Send className="h-4 w-4" /> Atualizar Status
          </Button>
        </form>
        {statusFeedback && <p className="text-xs font-medium text-indigo-700">{statusFeedback}</p>}
      </div>

      {/* Seção 2: Gerenciamento do Catálogo (CRUD) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Gerenciar Produtos</h1>
            <p className="text-sm text-slate-500">Cadastre, edite preços/estoque ou remova itens.</p>
          </div>
          <Button onClick={handleOpenCreate}>
            <Plus className="h-4 w-4" /> Novo Produto
          </Button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Produto</th>
                <th className="px-4 py-3">Categoria</th>
                <th className="px-4 py-3">Preço</th>
                <th className="px-4 py-3">Estoque</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data?.items.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900">{product.name}</td>
                  <td className="px-4 py-3 text-slate-600">{product.category}</td>
                  <td className="px-4 py-3 font-medium">{formatCurrency(product.price)}</td>
                  <td className="px-4 py-3">{product.stockQuantity} un.</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(product)}
                      className="inline-flex rounded p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer"
                      title="Editar"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="inline-flex rounded p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data && (
          <Pagination
            pageNumber={data.pageNumber}
            totalPages={data.totalPages}
            hasPreviousPage={data.hasPreviousPage}
            hasNextPage={data.hasNextPage}
            onPageChange={setPageNumber}
          />
        )}
      </div>

      {isModalOpen && (
        <ProductFormModal
          initialProduct={editingProduct}
          onClose={() => setIsModalOpen(false)}
          onSubmit={async (payload) => {
            if (editingProduct) {
              await updateMutation.mutateAsync({ id: editingProduct.id, payload });
              showToast('Produto atualizado com sucesso!');
            } else {
              await createMutation.mutateAsync(payload);
              showToast('Produto cadastrado com sucesso!');
            }
          }}
        />
      )}
    </div>
  );
}
