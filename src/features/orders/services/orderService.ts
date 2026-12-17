import { httpClient } from '../../../shared/api/httpClient';
import type { CreateOrderRequest, OrderResponse, OrderStatusCode } from '../types/order.types';

export const orderService = {
  createOrder: async (payload: CreateOrderRequest): Promise<OrderResponse> => {
    const { data } = await httpClient.post<OrderResponse>('/api/Orders', payload);
    return data;
  },

  getMyOrders: async (): Promise<OrderResponse[]> => {
    const { data } = await httpClient.get<OrderResponse[]>('/api/Orders/my-orders');
    return data;
  },

  updateStatus: async (orderId: string, status: OrderStatusCode): Promise<void> => {
    await httpClient.patch(`/api/Orders/${orderId}/status`, { status });
  },
};
