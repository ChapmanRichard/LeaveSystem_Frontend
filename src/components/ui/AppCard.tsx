import type { ReactNode } from 'react';

import { Card } from 'antd';
import type { CardProps } from 'antd';

interface AppCardProps extends Omit<CardProps, 'className'> {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
}

export const AppCard = ({ children, className, highlight = false, ...rest }: AppCardProps): JSX.Element => {
  return (
    <Card
      {...rest}
      className={[
        'rounded-md border border-stone-300 bg-white shadow-none transition-colors duration-200',
        highlight ? 'border-l-4 border-l-rust-red' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Card>
  );
};