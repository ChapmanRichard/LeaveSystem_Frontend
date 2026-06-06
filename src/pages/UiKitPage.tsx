import { useState } from 'react';

import { Card, Space, Tag, Typography } from 'antd';
import { Bell, Factory, ShieldCheck } from 'lucide-react';

import {
  AppButton,
  AppCard,
  AppCheckbox,
  AppCheckboxGroup,
  AppConfirmDialog,
  AppDatePicker,
  AppDrawer,
  AppEmptyState,
  AppInfoDialog,
  AppMetricCard,
  AppPagination,
  AppRadioGroup,
  AppResultState,
  AppTabs,
  appToast,
} from '@/components/ui';

export const UiKitPage = (): JSX.Element => {
  const [infoOpen, setInfoOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [radioValue, setRadioValue] = useState('factory');
  const [checkboxValues, setCheckboxValues] = useState<string[]>(['notice']);

  return (
    <div className="space-y-6">
      <Space direction="vertical" size={4}>
        <Typography.Title level={2} className="!mb-0 !text-stone-900">
          UI Kit
        </Typography.Title>
        <Typography.Text className="text-stone-600">Rust-Red Industrial UI primitives with strict enterprise constraints.</Typography.Text>
      </Space>

      <Card className="rounded-md border border-stone-200 shadow-none" title="Industrial Metric Cards">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <AppMetricCard title="Production Sites" value={12} extra={<Factory size={16} className="text-rust-red" />} />
          <AppMetricCard title="Safety Alerts" value={4} extra={<Bell size={16} className="text-rust-red-deep" />} />
          <AppMetricCard title="Compliance Score" value={98} extra={<ShieldCheck size={16} className="text-rust-red" />} />
        </div>
      </Card>

      <Card className="rounded-md border border-stone-200 shadow-none" title="Button Variants">
        <Space wrap>
          <AppButton tone="cancel" onClick={() => appToast.info('Cancel action')}>Cancel</AppButton>
          <AppButton tone="confirm" onClick={() => appToast.success('Confirm action')}>Confirm</AppButton>
          <AppButton tone="agree" onClick={() => appToast.success('Agreed')}>Approve</AppButton>
          <AppButton tone="reject" onClick={() => appToast.error('Rejected')}>Reject</AppButton>
          <AppButton tone="info" onClick={() => setInfoOpen(true)}>Information</AppButton>
        </Space>
        <div className="mt-3">
          <Tag className="rounded-sm border-stone-300 bg-stone-100 text-stone-700">duration-200</Tag>
        </div>
      </Card>

      <Card className="rounded-md border border-stone-200 shadow-none" title="Dialog + Drawer Variants">
        <Space wrap>
          <AppButton tone="confirm" onClick={() => setConfirmOpen(true)}>Open Confirm Dialog</AppButton>
          <AppButton tone="info" onClick={() => setInfoOpen(true)}>Open Information Dialog</AppButton>
          <AppButton tone="neutral" onClick={() => setDrawerOpen(true)}>Open Drawer</AppButton>
        </Space>
      </Card>

      <AppCard title="Tabs + DatePicker + Pagination" highlight>
        <AppTabs
          items={[
            {
              key: 'overview',
              label: 'Overview',
              children: (
                <div className="space-y-4">
                  <AppDatePicker placeholder="Select date" />
                  <AppPagination current={1} pageSize={10} total={120} />
                </div>
              ),
            },
            {
              key: 'empty',
              label: 'Empty',
              children: <AppEmptyState description="No pending manufacturing tasks." />,
            },
            {
              key: 'result',
              label: 'Result',
              children: (
                <AppResultState
                  status="success"
                  title="Deployment Ready"
                  subTitle="Rust Red UI kit passes current build validation."
                  actionLabel="Acknowledge"
                  onAction={() => appToast.success('Acknowledged')}
                />
              ),
            },
          ]}
        />
      </AppCard>

      <AppCard title="Radio + Checkbox" highlight>
        <Space direction="vertical" size={14} className="w-full">
          <AppRadioGroup
            value={radioValue}
            onChange={(event) => setRadioValue(String(event.target.value))}
            options={[
              { label: 'Factory', value: 'factory' },
              { label: 'Quality', value: 'quality' },
              { label: 'Dispatch', value: 'dispatch' },
            ]}
          />

          <AppCheckbox checked={checkboxValues.includes('notice')} onChange={(event) => setCheckboxValues(event.target.checked ? ['notice'] : [])}>
            Enable Notice Reminder
          </AppCheckbox>

          <AppCheckboxGroup
            value={checkboxValues}
            options={[
              { label: 'Notice', value: 'notice' },
              { label: 'Email', value: 'email' },
              { label: 'SMS', value: 'sms' },
            ]}
            onChange={(values: Array<string | number | boolean>) => setCheckboxValues(values.map((value) => String(value)))}
          />
        </Space>
      </AppCard>

      <AppInfoDialog
        open={infoOpen}
        title="Information"
        description="This is the reusable information dialog that future pages can call directly."
        onClose={() => setInfoOpen(false)}
      />

      <AppConfirmDialog
        open={confirmOpen}
        title="Confirm action"
        content="This is the reusable confirm dialog. Replace the handler with your business action when needed."
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          appToast.success('Confirmed');
          setConfirmOpen(false);
        }}
      />

      <AppDrawer open={drawerOpen} title="Industrial Drawer" onClose={() => setDrawerOpen(false)}>
        <Space direction="vertical" size={12} className="w-full">
          <Typography.Text className="text-stone-600">The drawer component is standardized for the industrial visual system.</Typography.Text>
          <AppButton tone="confirm" onClick={() => setDrawerOpen(false)}>
            Close
          </AppButton>
        </Space>
      </AppDrawer>
    </div>
  );
};