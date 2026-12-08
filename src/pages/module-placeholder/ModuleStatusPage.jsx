import React from 'react';
import { Clock } from 'lucide-react';

export default function ModuleStatusPage({ title, phase, description }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
        <Clock className="h-3.5 w-3.5" /> Status: Belum Dikerjakan • Jadwal: {phase}
      </div>
      <h1 className="mt-3 text-xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">{description}</p>
    </div>
  );
}
