'use client';

import React from 'react';
import { Download } from 'lucide-react';

/**
 * Skeleton loading components that mimic the structure of each page
 * Uses ink tokens and animate-pulse with motion-reduce support
 */

const baseSkeleton = 'bg-ink-200 rounded animate-pulse motion-reduce:animate-none';

export function SkeletonNav() {
  return (
    <>
      <header role="status" aria-label="Cargando navegación" className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-ink-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`${baseSkeleton} w-10 h-10 rounded-xl`} />
              <div className="min-w-0">
                <div className={`${baseSkeleton} h-6 w-32 rounded`} />
                <div className={`${baseSkeleton} h-4 w-24 rounded`} />
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`${baseSkeleton} h-10 w-24 rounded-lg`} />
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <div className={`${baseSkeleton} h-10 w-32 rounded-xl`} />
              <div className={`${baseSkeleton} h-10 w-10 rounded-xl`} />
              <div className={`${baseSkeleton} h-10 w-10 rounded-xl`} />
            </div>
          </div>
        </div>
      </header>
      <nav
        aria-label="Navegación principal"
        role="status"
        className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-surface border-t border-ink-200 shadow-lg px-1 py-1 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex justify-around items-center">
          {[...Array(5)].map((_, i) => (
            <div key={i} className={`${baseSkeleton} h-16 w-16 rounded-lg flex flex-col items-center gap-1`} />
          ))}
        </div>
      </nav>
    </>
  );
}

export function SkeletonStatCard() {
  return (
    <div role="status" aria-label="Cargando estadística" className="bg-surface rounded-2xl border border-ink-200 shadow-sm hover:shadow-md transition-colors-200 p-6 flex items-center gap-4">
      <div className={`${baseSkeleton} p-3 w-12 h-12 rounded-xl`} />
      <div className="space-y-1">
        <div className={`${baseSkeleton} h-4 w-24 rounded`} />
        <div className={`${baseSkeleton} h-8 w-16 rounded`} />
      </div>
    </div>
  );
}

export function SkeletonClientCard() {
  return (
    <div role="status" aria-label="Cargando cliente" className="bg-surface rounded-2xl border border-ink-200 p-5 shadow-xs hover:shadow-md transition-colors-200 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className={`${baseSkeleton} h-5 w-48 rounded flex-1`} />
          <div className={`${baseSkeleton} h-5 w-20 rounded-full shrink-0`} />
        </div>
        <div className="space-y-1 text-xs mb-4">
          <div className="flex items-center gap-2">
            <div className={`${baseSkeleton} w-3.5 h-3.5 rounded`} />
            <div className={`${baseSkeleton} h-3.5 w-32 rounded`} />
          </div>
          <div className="flex items-center gap-2">
            <div className={`${baseSkeleton} w-3.5 h-3.5 rounded`} />
            <div className={`${baseSkeleton} h-3.5 w-40 rounded`} />
          </div>
          <div className={`${baseSkeleton} h-3 w-48 rounded pl-5`} />
        </div>
      </div>
      <div className="pt-3 border-t border-ink-200">
        <div className="grid grid-cols-3 gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className={`${baseSkeleton} h-10 rounded-xl`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonAttendanceCard({ hasAttended = false }: { hasAttended?: boolean }) {
  return (
    <div role="status" aria-label="Cargando tarjeta de asistencia" className={`bg-surface rounded-2xl border border-ink-200 p-4 transition-colors-200 flex items-center justify-between ${hasAttended ? 'bg-emerald-50/40 border-emerald-200' : ''}`}>
      <div>
        <div className="flex items-center gap-2">
          <div className={`${baseSkeleton} h-4 w-32 rounded`} />
          <div className={`${baseSkeleton} h-5 w-20 rounded-full`} />
        </div>
        <div className={`${baseSkeleton} h-3 w-24 rounded mt-1`} />
        <div className={`${baseSkeleton} h-2.5 w-36 rounded mt-1`} />
      </div>
      <div className={`${baseSkeleton} h-8 w-28 rounded-xl`} />
    </div>
  );
}

export function SkeletonExpirationCard() {
  return (
    <div role="status" aria-label="Cargando tarjeta de vencimiento" className="bg-surface rounded-2xl border border-ink-200 p-5 shadow-xs hover:shadow-md transition-colors-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <div className={`${baseSkeleton} h-5 w-40 rounded`} />
          <div className={`${baseSkeleton} h-5 w-20 rounded-full`} />
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <div className={`${baseSkeleton} h-3 w-32 rounded`} />
          <div className={`${baseSkeleton} h-3 w-36 rounded`} />
        </div>
        <div className={`${baseSkeleton} h-3 w-40 rounded`} />
      </div>
      <div className="flex items-center gap-2">
        <div className={`${baseSkeleton} h-10 w-36 rounded-xl`} />
        <div className={`${baseSkeleton} h-10 w-24 rounded-xl`} />
      </div>
    </div>
  );
}

export function SkeletonReportCard() {
  return (
    <div role="status" aria-label="Cargando tarjeta de reporte" className="bg-surface rounded-2xl border border-ink-200 p-6 flex items-center gap-4">
      <div className={`${baseSkeleton} p-3 w-12 h-12 rounded-xl`} />
      <div className="space-y-1">
        <div className={`${baseSkeleton} h-3 w-24 rounded`} />
        <div className={`${baseSkeleton} h-7 w-16 rounded`} />
        <div className={`${baseSkeleton} h-2.5 w-32 rounded`} />
      </div>
    </div>
  );
}

export function SkeletonChart() {
  // Fixed heights to avoid Math.random() during render (impure function)
  const heights = [120, 80, 160, 100, 140, 60];
  return (
    <div role="status" aria-label="Cargando gráfico" className="bg-surface rounded-2xl border border-ink-200 p-6 h-72">
      <div className={`${baseSkeleton} h-6 w-40 rounded mb-4`} />
      <div className="flex items-end justify-between h-[260px] px-2">
        {heights.map((height, i) => (
          <div
            key={i}
            className={`${baseSkeleton} w-full max-w-[60px] rounded-t-xl`}
            style={{ height: `${height}px` }}
          />
        ))}
      </div>
    </div>
  );
}

export function SkeletonCashSummary() {
  return (
    <div role="status" aria-label="Cargando resumen de caja" className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-surface rounded-2xl border border-ink-200 p-6 flex items-center gap-4">
            <div className={`${baseSkeleton} p-3 w-12 h-12 rounded-xl`} />
            <div className="space-y-1">
              <div className={`${baseSkeleton} h-3 w-20 rounded`} />
              <div className={`${baseSkeleton} h-7 w-16 rounded`} />
            </div>
          </div>
        ))}
      </div>
      <div className="bg-surface rounded-2xl border border-ink-200 p-6">
        <div className={`${baseSkeleton} h-6 w-40 rounded mb-4`} />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`${baseSkeleton} p-4 rounded-xl`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonCashClosingForm() {
  return (
    <div role="status" aria-label="Cargando formulario de cierre de caja" className="bg-surface rounded-2xl border border-ink-200 p-6 space-y-4">
      <div className="flex items-center gap-2">
        <div className={`${baseSkeleton} p-3 w-12 h-12 rounded-lg`} />
        <div className={`${baseSkeleton} h-6 w-32 rounded`} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <div className={`${baseSkeleton} h-3 w-40 rounded mb-1`} />
          <div className={`${baseSkeleton} h-10 w-full rounded-xl`} />
        </div>
        <div>
          <div className={`${baseSkeleton} h-3 w-32 rounded mb-1`} />
          <div className={`${baseSkeleton} h-10 w-full rounded-xl`} />
        </div>
      </div>
      <div>
        <div className={`${baseSkeleton} h-3 w-24 rounded mb-1`} />
        <div className={`${baseSkeleton} h-20 w-full rounded-xl`} />
      </div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-ink-100">
        <div className={`${baseSkeleton} h-12 w-full sm:w-48 rounded-xl`} />
        <div className={`${baseSkeleton} h-10 w-40 rounded-xl`} />
      </div>
    </div>
  );
}

export function SkeletonCashHistory() {
  return (
    <div role="status" aria-label="Cargando historial de cierres" className="bg-surface rounded-2xl border border-ink-200 p-6 space-y-4">
      <div className="flex items-center gap-2">
        <div className={`${baseSkeleton} p-3 w-12 h-12 rounded-lg`} />
        <div className={`${baseSkeleton} h-6 w-40 rounded`} />
      </div>
      <div className="space-y-2">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="p-4 rounded-xl border transition-colors-200 bg-surface border-ink-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`${baseSkeleton} h-5 w-20 rounded-full shrink-0`} />
                <div>
                  <div className={`${baseSkeleton} h-4 w-32 rounded`} />
                  <div className={`${baseSkeleton} h-3 w-24 rounded mt-0.5`} />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">
                <div className={`${baseSkeleton} h-4 w-40 rounded`} />
                <div className={`${baseSkeleton} h-4 w-40 rounded`} />
                <div className={`${baseSkeleton} h-4 w-32 rounded`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonClientDetail() {
  return (
    <div role="status" aria-label="Cargando ficha de cliente" className="space-y-6">
      <div>
        <div className={`${baseSkeleton} h-6 w-40 rounded mb-2`} />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`${baseSkeleton} h-8 w-8 rounded-full`} />
            <div>
              <div className={`${baseSkeleton} h-7 w-48 rounded`} />
              <div className={`${baseSkeleton} h-5 w-20 rounded-full`} />
            </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className={`${baseSkeleton} h-12 w-full rounded-xl`} />
            <div className={`${baseSkeleton} h-12 w-36 rounded-xl`} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-surface rounded-2xl border border-ink-200 p-6 space-y-4">
          <div className={`${baseSkeleton} h-6 w-40 rounded border-b border-ink-200 pb-3`} />
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="space-y-1">
                <div className={`${baseSkeleton} h-3 w-24 rounded`} />
                <div className={`${baseSkeleton} h-10 w-full rounded-xl`} />
              </div>
            ))}
          </div>
          <div className={`${baseSkeleton} h-10 w-32 rounded pt-4 border-t border-ink-200 self-end`} />
        </div>
        <div className="space-y-4">
          <div className="bg-brand-50/50 border-brand-200 rounded-2xl border p-6 space-y-3">
            <div className={`${baseSkeleton} h-3 w-24 rounded`} />
            <div className={`${baseSkeleton} h-8 w-24 rounded`} />
            <div className="space-y-1">
              <div className={`${baseSkeleton} h-3 w-32 rounded`} />
              <div className={`${baseSkeleton} h-3 w-32 rounded`} />
              <div className={`${baseSkeleton} h-3 w-32 rounded`} />
            </div>
          </div>
          <div className="bg-surface rounded-2xl border border-ink-200 p-6 space-y-3">
            <div className="flex items-center gap-2">
              <div className={`${baseSkeleton} p-2 w-8 h-8 rounded-lg`} />
              <div className={`${baseSkeleton} h-5 w-24 rounded`} />
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="p-2.5 rounded-lg text-xs flex justify-between items-center transition-colors-200 bg-ink-50">
                  <div className="flex-1">
                    <div className={`${baseSkeleton} h-4 w-20 rounded`} />
                    <div className={`${baseSkeleton} h-2.5 w-16 rounded mt-0.5`} />
                  </div>
                  <div className={`${baseSkeleton} h-8 w-20 rounded`} />
                </div>
              ))}
            </div>
          </div>
          <div className="bg-surface rounded-2xl border border-ink-200 p-6 space-y-3">
            <div className="flex items-center gap-2">
              <div className={`${baseSkeleton} p-2 w-8 h-8 rounded-lg`} />
              <div className={`${baseSkeleton} h-5 w-24 rounded`} />
            </div>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="text-xs flex justify-between items-center py-1 border-b border-ink-200 last:border-0">
                  <div className={`${baseSkeleton} h-3 w-24 rounded`} />
                  <div className={`${baseSkeleton} h-3 w-16 rounded`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonDashboard() {
  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-8">
      <SkeletonNav />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="bg-surface p-6 rounded-2xl border border-ink-200 shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className={`${baseSkeleton} h-8 w-48 rounded`} />
              <div className={`${baseSkeleton} h-4 w-56 rounded mt-1`} />
            </div>
            <div className={`${baseSkeleton} h-12 w-40 rounded-xl`} />
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <SkeletonStatCard key={i} />
          ))}
        </div>
        <div className="space-y-4">
          <div className={`${baseSkeleton} h-7 w-40 rounded`} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <SkeletonClientCard key={i} />
            ))}
          </div>
          <div className={`${baseSkeleton} h-12 w-full rounded`} />
        </div>
      </main>
    </div>
  );
}

export function SkeletonAttendance() {
  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-8">
      <SkeletonNav />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="bg-surface p-6 rounded-2xl border border-ink-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className={`${baseSkeleton} w-6 h-6 rounded`} />
              <div className={`${baseSkeleton} h-7 w-56 rounded`} />
            </div>
            <div className={`${baseSkeleton} h-4 w-64 rounded mt-1`} />
          </div>
          <div className={`${baseSkeleton} h-14 w-48 rounded-xl`} />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <form className="relative w-full sm:w-80 flex gap-2">
            <div className="relative flex-1">
              <div className={`${baseSkeleton} w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 rounded`} />
              <div className={`${baseSkeleton} h-10 w-full pl-10 pr-4 rounded-xl`} />
            </div>
            <div className={`${baseSkeleton} h-10 w-24 rounded-xl`} />
          </form>
          <div className="flex gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`${baseSkeleton} h-8 w-24 rounded-xl whitespace-nowrap`} />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonAttendanceCard key={i} hasAttended={i % 3 === 0} />
          ))}
        </div>
        <div className={`${baseSkeleton} h-12 w-full rounded`} />
      </main>
    </div>
  );
}

export function SkeletonExpirations() {
  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-8">
      <SkeletonNav />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="bg-surface p-6 rounded-2xl border border-ink-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className={`${baseSkeleton} w-6 h-6 rounded`} />
              <div className={`${baseSkeleton} h-7 w-64 rounded`} />
            </div>
            <div className={`${baseSkeleton} h-4 w-64 rounded mt-1`} />
          </div>
          <div className={`${baseSkeleton} h-14 w-48 rounded-xl`} />
        </div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <SkeletonExpirationCard key={i} />
          ))}
        </div>
      </main>
    </div>
  );
}

export function SkeletonReports() {
  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-8">
      <SkeletonNav />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div>
          <div className={`${baseSkeleton} h-8 w-48 rounded`} />
          <div className={`${baseSkeleton} h-4 w-56 rounded mt-1`} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <SkeletonReportCard key={i} />
          ))}
        </div>
        <div className="bg-surface rounded-2xl border border-ink-200 p-6 space-y-3">
          <div className={`${baseSkeleton} h-6 w-48 rounded`} />
          <SkeletonChart />
        </div>
        <div className="bg-surface rounded-2xl border border-ink-200 p-6">
          <div className={`${baseSkeleton} h-6 w-40 rounded border-b border-ink-200 pb-3 mb-4`} />
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-ink-200">
              <thead>
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium text-ink-500 uppercase tracking-wider">{/* Month */}</th>
                  <th className="px-3 py-2 text-right text-xs font-medium text-ink-500 uppercase tracking-wider">{/* Payments */}</th>
                  <th className="px-3 py-2 text-right text-xs font-medium text-ink-500 uppercase tracking-wider">{/* Revenue */}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {[...Array(6)].map((_, i) => (
                  <tr key={i} className="hover:bg-ink-50 transition-colors">
                    <td className="px-3 py-2 text-sm font-medium text-ink-900 truncate max-w-[80px]">{/* Skeleton month */}</td>
                    <td className="px-3 py-2 text-right text-xs text-ink-600">{/* Skeleton payments */}</td>
                    <td className="px-3 py-2 text-right text-sm font-bold text-ink-900">{/* Skeleton revenue */}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="bg-surface rounded-2xl border border-ink-200 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <div className={`${baseSkeleton} p-2 w-8 h-8 rounded-lg`} />
            <div className={`${baseSkeleton} h-6 w-32 rounded`} />
          </div>
          <div className={`${baseSkeleton} h-4 w-full rounded`} />
          <div className="overflow-x-auto">
            <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end min-w-[360px]">
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">{/* From label */}</label>
                <div className={`${baseSkeleton} w-full px-3 py-2 rounded-lg`} />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-700 mb-1">{/* To label */}</label>
                <div className={`${baseSkeleton} w-full px-3 py-2 rounded-lg`} />
              </div>
              <button
                type="submit"
                className="sm:col-span-2 lg:col-span-2 px-4 py-2.5 rounded-lg bg-brand-solid text-white text-sm font-medium flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Descargar reporte (Excel)</span>
              </button>
            </form>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SkeletonReportCard />
          <SkeletonReportCard />
        </div>
      </main>
    </div>
  );
}

export function SkeletonCash() {
  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-8">
      <SkeletonNav />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="bg-surface p-6 rounded-2xl border border-ink-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className={`${baseSkeleton} w-7 h-7 rounded`} />
              <div className={`${baseSkeleton} h-8 w-24 rounded`} />
            </div>
            <div className={`${baseSkeleton} h-4 w-56 rounded mt-1`} />
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className={`${baseSkeleton} h-10 w-24 rounded-xl`} />
              <div className={`${baseSkeleton} h-10 w-20 rounded-xl`} />
            </div>
            <div className={`${baseSkeleton} h-10 w-48 rounded-xl`} />
          </div>
        </div>
        <SkeletonCashSummary />
        <SkeletonCashClosingForm />
        <SkeletonCashHistory />
      </main>
    </div>
  );
}

export function SkeletonClientDetailPage() {
  return (
    <div className="min-h-screen flex flex-col pb-12">
      <SkeletonNav />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 space-y-6">
        <SkeletonClientDetail />
      </main>
    </div>
  );
}