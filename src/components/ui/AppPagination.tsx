import { Pagination } from 'antd';
import type { PaginationProps } from 'antd';

export const AppPagination = ({ className, ...rest }: PaginationProps): JSX.Element => {
  return (
    <Pagination
      {...rest}
      className={[
        '[&_.ant-pagination-item]:transition-colors [&_.ant-pagination-item]:duration-200 [&_.ant-pagination-item:hover]:!border-rust-red/70 [&_.ant-pagination-item:hover_a]:!text-rust-red [&_.ant-pagination-item-active]:!border-rust-red [&_.ant-pagination-item-active_a]:!text-rust-red',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};