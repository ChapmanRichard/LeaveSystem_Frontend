import { Tabs } from 'antd';
import type { TabsProps } from 'antd';

export const AppTabs = ({ className, ...rest }: TabsProps): JSX.Element => {
  return (
    <Tabs
      {...rest}
      className={[
        '[&_.ant-tabs-tab]:transition-colors [&_.ant-tabs-tab]:duration-200 [&_.ant-tabs-tab-btn]:text-stone-600 [&_.ant-tabs-tab:hover_.ant-tabs-tab-btn]:text-rust-red [&_.ant-tabs-tab-active_.ant-tabs-tab-btn]:!text-rust-red [&_.ant-tabs-ink-bar]:!bg-rust-red',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};