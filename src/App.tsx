import { useState, useCallback } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ShoppingCart, Store, LogOut, LayoutDashboard, Package } from 'lucide-react';
import type { OrderStatusUpdatedEvent } from './features/orders/types/order.types';
import { useAuth } from './features/auth/hooks/useAuth';
import { useOrderSignalR } from './features/orders/hooks/useOrderSignalR';
import { StorePage } from './pages/StorePage';
import { LoginPage } from './pages/LoginPage';
import { ProtectedRoute } from './app/routes/ProtectedRoute';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { CartDrawer } from './features/orders/components/CartDrawer';
import { useToast } from './shared/components/ToastProvider';
import { useCart } from './features/orders/context/useCart';

function AppShell() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { totalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { showToast } = useToast();

  const handleSignalRNotification = useCallback(
  (event: OrderStatusUpdatedEvent) => {
    showToast(`Pedido #${event.orderId.slice(0, 8)} atualizado para: ${event.status}`, 'info');
  },
  [showToast]
);

  useOrderSignalR(isAuthenticated, handleSignalRNotification);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-bold text-indigo-600 text-lg">
            <Store className="h-6 w-6" />
            <span>EcommerceWeb</span>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-5 text-sm font-medium">
            <Link to="/" className="text-slate-600 hover:text-indigo-600">
              Vitrine
            </Link>

            {isAuthenticated && (
              <Link to="/my-orders" className="flex items-center gap-1 text-slate-600 hover:text-indigo-600">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">Meus Pedidos</span>
              </Link>
            )}

            {isAdmin && (
              <Link to="/admin" className="flex items-center gap-1 text-slate-600 hover:text-indigo-600">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}

            {/* Botão do Carrinho */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
                <span className="hidden md:inline text-xs text-slate-500">{user?.fullName}</span>
                <button
                  onClick={logout}
                  title="Sair"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Entrar
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<StorePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/my-orders"
            element={
              <ProtectedRoute>
                <MyOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
