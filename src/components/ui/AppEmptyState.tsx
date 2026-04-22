import type { ReactNode } from 'react';

import { Empty } from 'antd';
import { Box } from 'lucide-react';

interface AppEmptyStateProps {
  description?: ReactNode;
}

export const AppEmptyState = ({ description = 'No industrial data available yet.' }: AppEmptyStateProps): JSX.Element => {
  return (
    <Empty
      image={<Box size={48} className="mx-auto text-rust-red" />}
      description={<span className="text-stone-600">{description}</span>}
    />
  );
};