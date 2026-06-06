import type { ReactNode } from 'react';

import { Modal, Space, Typography } from 'antd';
import { AlertTriangle } from 'lucide-react';

import { AppButton } from './AppButton';

interface AppConfirmDialogProps {
  cancelText?: string;
  confirmText?: string;
  content: ReactNode;
  confirmLoading?: boolean;
  open: boolean;
  title: string;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
}

export const AppConfirmDialog = ({
  cancelText = 'Cancel',
  confirmLoading = false,
  confirmText = 'Confirm',
  content,
  open,
  title,
  onCancel,
  onConfirm,
}: AppConfirmDialogProps): JSX.Element => {
  return (
    <Modal
      open={open}
      title={
        <div className="flex items-center gap-2 text-stone-900">
          <AlertTriangle size={18} className="text-rust-red" />
          <span>{title}</span>
        </div>
      }
      onCancel={onCancel}
      classNames={{
        content: '!rounded-md !border !border-stone-300 !bg-stone-50',
        header: '!rounded-t-md !bg-stone-50',
      }}
      footer={
        <Space className="justify-end">
          <AppButton tone="cancel" onClick={onCancel}>
            {cancelText}
          </AppButton>
          <AppButton tone="confirm" loading={confirmLoading} onClick={onConfirm}>
            {confirmText}
          </AppButton>
        </Space>
      }
    >
      <Typography.Paragraph className="mb-0 border-l-4 border-l-rust-red pl-3 text-base leading-7 text-stone-700">{content}</Typography.Paragraph>
    </Modal>
  );
};