'use client';

import dynamic from 'next/dynamic';
import { Card } from '@/components/UIComponents';

// Lazy load RevenueChart with SSR disabled to reduce initial bundle size
const RevenueChart = dynamic(
  () => import('./RevenueChart').then((mod) => mod.RevenueChart),
  {
    ssr: false,
    loading: () => (
      <Card className="h-72 flex items-center justify-center bg-surface border-ink-200">
        <div className="w-full h-full flex items-center justify-center">
          <div className="animate-pulse bg-ink-200 rounded-xl w-full h-full max-w-[600px]" />
        </div>
      </Card>
    ),
  }
);

interface RevenueChartLazyProps {
  data: { month: string; label: string; revenue: number; count: number }[];
}

export function RevenueChartLazy({ data }: RevenueChartLazyProps) {
  return <RevenueChart data={data} />;
}