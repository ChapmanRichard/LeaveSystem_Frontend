import type { ReactNode } from 'react';

import { Card, Typography } from 'antd';

interface AppMetricCardProps {
  extra?: ReactNode;
  title: string;
  value: number | string;
}

export const AppMetricCard = ({ extra, title, value }: AppMetricCardProps): JSX.Element => {
  return (
    <Card className="rounded-md border border-stone-300 bg-white shadow-none transition-colors duration-200">
      <div className="mb-3 h-0.5 w-full bg-rust-red" />
      <Typography.Text className="text-sm text-stone-600">{title}</Typography.Text>
      <div className="mt-2 flex items-end justify-between gap-2">
        <Typography.Text className="font-mono text-2xl font-semibold text-stone-900">{value}</Typography.Text>
        {extra}
      </div>
    </Card>
  );
};