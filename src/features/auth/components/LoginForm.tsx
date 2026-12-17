import { useState, type FormEvent } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../../../shared/components/Input';
import { Button } from '../../../shared/components/Button';
import { getApiErrorMessage } from '../../../shared/api/httpClient';

interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [needsTwoFactor, setNeedsTwoFactor] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await login({
        email,
        password,
        twoFactorCode: needsTwoFactor ? twoFactorCode : null,
      });

      if (response.requiresTwoFactor) {
        setNeedsTwoFactor(true);
      } else {
        onSuccess();
      }
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && (
        <div className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700 border border-rose-200">
          {error}
        </div>
      )}

      <Input
        label="E-mail"
        type="email"
        required
        placeholder="admin@ecommerce.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={needsTwoFactor}
      />

      <Input
        label="Senha"
        type="password"
        required
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={needsTwoFactor}
      />

      {needsTwoFactor && (
        <div className="rounded-lg bg-indigo-50 p-3 border border-indigo-200 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm font-medium text-indigo-800">
            <ShieldCheck className="h-4 w-4" />
            Autenticação em Dois Fatores (2FA)
          </div>
          <Input
            label="Código de 6 dígitos"
            type="text"
            maxLength={6}
            required
            placeholder="000000"
            value={twoFactorCode}
            onChange={(e) => setTwoFactorCode(e.target.value)}
          />
        </div>
      )}

      <Button type="submit" isLoading={isLoading} className="w-full mt-2">
        {needsTwoFactor ? 'Validar Código 2FA' : 'Entrar'}
      </Button>
    </form>
  );
}
