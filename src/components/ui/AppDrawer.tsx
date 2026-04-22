import { Drawer } from 'antd';
import type { DrawerProps } from 'antd';

export const AppDrawer = ({ classNames, ...rest }: DrawerProps): JSX.Element => {
  return (
    <Drawer
      {...rest}
      classNames={{
        body: 'bg-stone-50',
        content: 'border-l border-l-stone-300',
        header: 'border-b border-b-stone-300 bg-stone-900 text-stone-100',
        ...classNames,
      }}
    />
  );
};