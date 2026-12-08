import React from 'react';
import { Loader2, AlertTriangle, Inbox } from 'lucide-react';

export function LoadingState({ message = 'Memuat data...' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-10 text-slate-600">
      <Loader2 className="mb-3 h-7 w-7 animate-spin text-brand-500" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

export function ErrorState({ message = 'Terjadi kesalahan saat memuat data.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-800">
      <AlertTriangle className="mb-3 h-7 w-7 text-red-600" />
      <p className="text-sm font-semibold">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
        >
          Coba Lagi
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'Belum ada data', description = 'Data akan tampil di sini setelah tersedia.' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <Inbox className="mb-3 h-8 w-8 text-slate-400" />
      <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}
