import type { ReactNode } from 'react';

import { Modal, Space, Typography } from 'antd';
import { Info } from 'lucide-react';

import { AppButton } from './AppButton';

interface AppInfoDialogProps {
  open: boolean;
  title: string;
  description: ReactNode;
  okText?: string;
  onClose: () => void;
}

export const AppInfoDialog = ({
  open,
  title,
  description,
  okText = 'Understood',
  onClose,
}: AppInfoDialogProps): JSX.Element => {
  return (
    <Modal
      open={open}
      title={
        <div className="flex items-center gap-2 text-stone-900">
          <Info size={20} className="text-rust-red" />
          <span className="text-lg font-semibold leading-6">{title}</span>
        </div>
      }
      onCancel={onClose}
      classNames={{
        content: '!rounded-md !border !border-stone-300 !bg-stone-50',
        header: '!rounded-t-md !bg-stone-50',
      }}
      footer={
        <Space className="justify-end">
          <AppButton tone="info" onClick={onClose}>
            {okText}
          </AppButton>
        </Space>
      }
    >
      <Typography.Paragraph className="mb-0 border-l-4 border-l-rust-red pl-3 text-base leading-7 text-stone-700">{description}</Typography.Paragraph>
    </Modal>
  );
};