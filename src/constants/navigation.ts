import type { MenuProps } from 'antd';
import { AppstoreOutlined } from '@ant-design/icons';
import { createElement } from 'react';

const BASE_ITEMS: MenuProps['items'] = [
  {
    key: '/ui-kit',
    label: 'UI Kit',
    icon: createElement(AppstoreOutlined),
  },
];

export const getNavigationItems = (): MenuProps['items'] => {
  return BASE_ITEMS;
};