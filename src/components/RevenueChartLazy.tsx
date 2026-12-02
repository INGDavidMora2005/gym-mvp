'use client';

import dynamic from 'next/dynamic';

// Lazy load RevenueChart with SSR disabled to reduce initial bundle size
const RevenueChart = dynamic(
  () => import('./RevenueChart').then((mod) => mod.RevenueChart),
  {
    ssr: false,
    loading: () => (
      <div className="animate-pulse bg-ink-200 rounded-xl w-full h-72" />
    ),
  }
);

interface RevenueChartLazyProps {
  data: { month: string; label: string; revenue: number; count: number }[];
}

export function RevenueChartLazy({ data }: RevenueChartLazyProps) {
  return <RevenueChart data={data} />;
}