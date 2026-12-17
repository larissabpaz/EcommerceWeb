export const OrderStatus = {
  Pending: 1,
  Paid: 2,
  Shipped: 3,
  Delivered: 4,
  Cancelled: 5,
} as const;

export type OrderStatusCode = (typeof OrderStatus)[keyof typeof OrderStatus];

export interface OrderItemRequest {
  productId: string;
  quantity: number;
}

export interface CreateOrderRequest {
  items: OrderItemRequest[];
}

export interface OrderItemResponse {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  subTotal: number;
}

export interface OrderResponse {
  id: string;
  userId: string;
  status: OrderStatusCode;
  totalAmount: number;
  createdAt: string;
  items: OrderItemResponse[];
}

export interface OrderStatusUpdatedEvent {
  orderId: string;
  status: string;
  updatedAt: string;
}
