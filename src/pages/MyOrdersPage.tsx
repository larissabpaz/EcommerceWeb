import { Package } from 'lucide-react';
import { useMyOrders } from '../features/orders/hooks/useOrders';
import { OrderStatusBadge } from '../features/orders/components/OrderStatusBadge';
import { TwoFactorSetupCard } from '../features/auth/components/TwoFactorSetupCard';
import { formatCurrency, formatDate } from '../shared/utils/formatters';

export function MyOrdersPage() {
  const { data: orders, isLoading } = useMyOrders();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Meus Pedidos & Segurança</h1>
        <p className="text-sm text-slate-500">
          Acompanhe o status dos seus pedidos em tempo real (SignalR) e configure seu 2FA.
        </p>
      </div>

      <TwoFactorSetupCard />

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">Histórico de Pedidos</h2>

        {isLoading && <div className="h-32 animate-pulse rounded-xl bg-slate-200" />}

        {orders && orders.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Você ainda não realizou nenhum pedido.
          </div>
        )}

        {orders?.map((order) => (
          <div
            key={order.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-indigo-600" />
                <span className="font-mono text-xs text-slate-500">#{order.id.slice(0, 8)}</span>
                <span className="text-xs text-slate-400">• {formatDate(order.createdAt)}</span>
              </div>
              <OrderStatusBadge status={order.status} />
            </div>

            <div className="divide-y divide-slate-100 text-sm">
              {order.items.map((item) => (
                <div key={item.productId} className="flex justify-between py-1.5">
                  <span className="text-slate-700">
                    {item.quantity}x {item.productName}
                  </span>
                  <span className="font-medium text-slate-900">{formatCurrency(item.subTotal)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between border-t border-slate-100 pt-2 text-sm font-bold text-slate-900">
              <span>Total do Pedido</span>
              <span>{formatCurrency(order.totalAmount)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
