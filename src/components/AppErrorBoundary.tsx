import type { ReactNode } from 'react';

import { Button, Result, Space, Typography } from 'antd';
import { ErrorBoundary as ReactErrorBoundary, type FallbackProps } from 'react-error-boundary';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

const renderFallback = ({ error, resetErrorBoundary }: FallbackProps): JSX.Element => {
  return (
    <Result
      status="500"
      title="Application Module Error"
      subTitle={error.message}
      extra={
        <Space direction="vertical" size={12}>
          <Typography.Text type="secondary">This module has been isolated. Please retry or refresh the page.</Typography.Text>
          <Button type="primary" onClick={resetErrorBoundary}>
            Retry
          </Button>
        </Space>
      }
    />
  );
};

export const AppErrorBoundary = ({ children }: AppErrorBoundaryProps): JSX.Element => {
  return (
    <ReactErrorBoundary FallbackComponent={renderFallback} onReset={() => window.location.reload()}>
      {children}
    </ReactErrorBoundary>
  );
};