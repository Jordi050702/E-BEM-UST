import React from 'react';
import { ExternalLink } from 'lucide-react';

const LINKS = [
  {
    title: 'Portal Akademik UST',
    url: 'https://portal.ustjogja.ac.id/',
    note: 'Tautan eksternal — pastikan URL final dikonfirmasi admin sebelum rilis.'
  },
  {
    title: 'SIPEDAR UST',
    url: 'https://sipedar.ustjogja.ac.id/',
    note: 'Sistem Pembelajaran Daring resmi Universitas Sarjanawiyata Tamansiswa.'
  },
  {
    title: 'Website Resmi UST',
    url: 'https://www.ustjogja.ac.id/',
    note: 'Portal informasi utama Universitas Sarjanawiyata Tamansiswa.'
  }
];

export default function CampusPortalPage() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h1 className="text-lg font-bold text-slate-900">Portal Kampus</h1>
        <p className="mt-1 text-xs text-slate-500">
          Kumpulan tautan eksternal resmi kampus (bukan klaim integrasi langsung).
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LINKS.map((item) => (
          <a
            key={item.title}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-500 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between text-sm font-bold text-slate-900">
                <span>{item.title}</span>
                <ExternalLink className="h-4 w-4 text-brand-500" />
              </div>
              <p className="mt-2 text-xs text-slate-500">{item.note}</p>
            </div>
            <div className="mt-4 text-[11px] font-medium text-brand-600">{item.url}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
