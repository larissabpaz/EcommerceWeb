import { OrderStatus, type OrderStatusCode } from '../types/order.types';

const statusMap: Record<OrderStatusCode, { label: string; className: string }> = {
  [OrderStatus.Pending]: { label: 'Pendente', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  [OrderStatus.Paid]: { label: 'Pago', className: 'bg-blue-50 text-blue-700 border-blue-200' },
  [OrderStatus.Shipped]: { label: 'Enviado', className: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  [OrderStatus.Delivered]: { label: 'Entregue', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  [OrderStatus.Cancelled]: { label: 'Cancelado', className: 'bg-rose-50 text-rose-700 border-rose-200' },
};

export function OrderStatusBadge({ status }: { status: OrderStatusCode }) {
  const info = statusMap[status] ?? { label: 'Desconhecido', className: 'bg-slate-100 text-slate-700' };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${info.className}`}>
      {info.label}
    </span>
  );
}
