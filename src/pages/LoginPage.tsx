import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store } from 'lucide-react';
import { LoginForm } from '../features/auth/components/LoginForm';
import { RegisterForm } from '../features/auth/components/RegisterForm';

export function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-md pt-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600 mb-3">
            <Store className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            {mode === 'login' ? 'Entrar na sua conta' : 'Criar nova conta'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {mode === 'login'
              ? 'Use admin@ecommerce.com / Admin@123 para testar como Admin'
              : 'Preencha seus dados para começar a comprar'}
          </p>
        </div>

        {mode === 'login' ? (
          <LoginForm onSuccess={() => navigate('/')} />
        ) : (
          <RegisterForm onSuccess={() => navigate('/')} />
        )}

        <div className="mt-6 border-t border-slate-100 pt-4 text-center text-xs text-slate-600">
          {mode === 'login' ? (
            <>
              Ainda não tem conta?{' '}
              <button
                onClick={() => setMode('register')}
                className="font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                Cadastre-se
              </button>
            </>
          ) : (
            <>
              Já possui uma conta?{' '}
              <button
                onClick={() => setMode('login')}
                className="font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                Fazer login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
