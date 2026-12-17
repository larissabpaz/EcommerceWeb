import { useEffect } from 'react';
import { HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { useQueryClient } from '@tanstack/react-query';
import { tokenStorage } from '../../../shared/utils/tokenStorage';
import type { OrderStatusUpdatedEvent } from '../types/order.types';

const API_URL = import.meta.env.VITE_API_URL ?? 'https://localhost:7209';

export function useOrderSignalR(
  isAuthenticated: boolean,
  onNotification?: (event: OrderStatusUpdatedEvent) => void
) {
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isAuthenticated) return;

    const connection = new HubConnectionBuilder()
      .withUrl(`${API_URL}/hubs/orders`, {
        accessTokenFactory: () => tokenStorage.getAccessToken() ?? '',
      })
      .withAutomaticReconnect()
      .configureLogging(LogLevel.Warning)
      .build();

    connection.on('OrderStatusUpdated', (payload: OrderStatusUpdatedEvent) => {
      queryClient.invalidateQueries({ queryKey: ['my-orders'] });
      onNotification?.(payload);
    });

    connection.start().catch((err) => {
      console.warn('Falha ao conectar no SignalR OrderHub:', err);
    });

    return () => {
      connection.stop();
    };
  }, [isAuthenticated, queryClient, onNotification]);
}
