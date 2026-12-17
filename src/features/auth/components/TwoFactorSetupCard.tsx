import { useState } from 'react';
import { ShieldCheck, KeyRound } from 'lucide-react';
import { authService } from '../services/authService';
import { Button } from '../../../shared/components/Button';
import { getApiErrorMessage } from '../../../shared/api/httpClient';
import type { TwoFactorSetupResponse } from '../types/auth.types';

export function TwoFactorSetupCard() {
  const [setupData, setSetupData] = useState<TwoFactorSetupResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEnable = async () => {
    setError('');
    setIsLoading(true);
    try {
      const data = await authService.setupTwoFactor();
      setSetupData(data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Autenticação em Dois Fatores (2FA)</h3>
            <p className="text-xs text-slate-500">
              Proteja sua conta com códigos TOTP (Google Authenticator / Authy).
            </p>
          </div>
        </div>

        {!setupData && (
          <Button variant="secondary" isLoading={isLoading} onClick={handleEnable}>
            Ativar 2FA
          </Button>
        )}
      </div>

      {error && <p className="mt-3 text-xs text-rose-600">{error}</p>}

      {setupData && (
        <div className="mt-4 rounded-lg bg-slate-50 p-4 border border-slate-200 text-xs space-y-2">
          <p className="font-medium text-emerald-700">
            2FA ativado com sucesso! Adicione a chave abaixo no seu aplicativo autenticador:
          </p>
          <div className="flex items-center gap-2 font-mono bg-white p-2 rounded border border-slate-200 select-all">
            <KeyRound className="h-4 w-4 text-slate-400 shrink-0" />
            <span className="break-all font-semibold text-slate-800">{setupData.secretKey}</span>
          </div>
          <p className="text-slate-500 break-all">
            <strong>URI TOTP:</strong> {setupData.qrCodeUri}
          </p>
        </div>
      )}
    </div>
  );
}
