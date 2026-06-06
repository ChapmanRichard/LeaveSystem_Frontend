import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { BellOutlined, MenuFoldOutlined, MenuUnfoldOutlined, ToolOutlined } from '@ant-design/icons';
import { Badge, Layout, Menu, Space, Typography } from 'antd';
import { Factory, LogOut } from 'lucide-react';

import { AppButton, AppConfirmDialog, appToast } from '@/components/ui';
import { getNavigationItems } from '@/constants/navigation';
import { clearAuthToken } from '@/hooks/useAuth';
import { useUiStore } from '@/store/uiStore';

const { Header, Sider, Content } = Layout;

const PAGE_TITLES: Record<string, string> = {
  '/ui-kit': 'UI Kit',
};

export const AdminLayout = (): JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const { sidebarCollapsed, toggleSidebar } = useUiStore();

  const pathParts = location.pathname.split('/').filter(Boolean);
  const selectedKey =
    pathParts.length === 0
      ? '/'
      : pathParts[0] === 'employee' || pathParts[0] === 'manager' || pathParts[0] === 'admin'
        ? `/${pathParts[0]}/${pathParts[1] ?? ''}`.replace(/\/$/, '')
        : `/${pathParts[0]}`;
  const pageTitle = PAGE_TITLES[selectedKey] ?? 'Workspace';
  const navigationItems = getNavigationItems();

  const handleLogout = (): void => {
    clearAuthToken();
    setIsLogoutConfirmOpen(false);
    appToast.success('Logout successful');
    navigate('/login', { replace: true });
  };

  return (
    <Layout className="min-h-screen bg-stone-50">
      <Header
        className="fixed left-0 top-0 z-30 grid h-20 w-full grid-cols-[auto,1fr,auto] items-center border-b border-stone-300 bg-stone-50 px-4 shadow-none md:px-6"
        style={{ lineHeight: 'normal' }}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-rust-red/60 bg-rust-red text-white">
              <ToolOutlined className="text-xl" />
            </div>
            <div>
              <Typography.Title level={4} className="!mb-0 !leading-none !text-stone-900">
                AskLeave
              </Typography.Title>
              <Typography.Text className="text-sm font-medium uppercase tracking-wide leading-4 text-stone-500">Rust Red Console</Typography.Text>
            </div>
          </div>
        </div>

        <Space direction="vertical" size={1} className="justify-self-start pl-6">
          <Typography.Text className="text-xs uppercase tracking-wide text-stone-500">Industrial Middle-end Console</Typography.Text>
          <Typography.Title level={3} className="!mb-0 !leading-none !text-stone-900">
            {pageTitle}
          </Typography.Title>
        </Space>

        <Space size={8} className="justify-self-end">
          <AppButton
            tone="neutral"
            icon={sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={toggleSidebar}
            className="!border-stone-400 !px-3"
          >
            {!sidebarCollapsed ? 'COLLAPSE' : null}
          </AppButton>
          <Badge dot color="#9a3412">
            <AppButton tone="neutral" icon={<BellOutlined />} className="!border-stone-400 !px-3" />
          </Badge>
          <AppButton tone="info" icon={<Factory size={14} />} className="!px-3">
            PLANT
          </AppButton>
          <AppButton
            tone="reject"
            icon={<LogOut size={14} aria-hidden="true" />}
            onClick={() => setIsLogoutConfirmOpen(true)}
            className="!px-3"
            aria-label="Logout"
          >
            LOG OUT
          </AppButton>
        </Space>
      </Header>

      <Layout className="bg-transparent pt-20">
        <Sider
          collapsible={false}
          trigger={null}
          collapsed={sidebarCollapsed}
          width={240}
          collapsedWidth={84}
          className="!min-h-[calc(100vh-80px)] overflow-hidden rounded-none border-r border-slate-600 bg-industrial-slate"
        >
          <Menu
            mode="inline"
            theme="dark"
            items={navigationItems}
            selectedKeys={[selectedKey]}
            onClick={({ key }) => navigate(String(key))}
            className="border-0 bg-transparent px-2 pt-4 [&_.ant-menu-item]:rounded-sm [&_.ant-menu-item]:border [&_.ant-menu-item]:border-transparent [&_.ant-menu-item]:text-stone-300 [&_.ant-menu-item]:font-bold [&_.ant-menu-item]:tracking-wide [&_.ant-menu-item]:uppercase [&_.ant-menu-item]:text-[15px] [&_.ant-menu-item]:transition-colors [&_.ant-menu-item]:duration-200 [&_.ant-menu-item:hover]:!border-rust-red/30 [&_.ant-menu-item:hover]:!bg-rust-red/10 [&_.ant-menu-item-selected]:!border-rust-red/40 [&_.ant-menu-item-selected]:!bg-rust-red/15 [&_.ant-menu-item-selected]:!text-rust-red"
          />
        </Sider>

        <Layout className="bg-transparent">
          <Content className="p-4 md:p-5">
            <div className="space-y-6 rounded-sm border border-stone-300 bg-white p-4 shadow-none md:p-5">
              <Outlet />
            </div>
          </Content>
        </Layout>
      </Layout>
      <AppConfirmDialog
        open={isLogoutConfirmOpen}
        title="Confirm Sign Out"
        content="Signing out will clear the current access token and return you to the sign-in page."
        cancelText="Stay Signed In"
        confirmText="Sign Out"
        onCancel={() => setIsLogoutConfirmOpen(false)}
        onConfirm={handleLogout}
      />
    </Layout>
  );
};