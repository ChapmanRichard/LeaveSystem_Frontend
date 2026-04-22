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
      title="页面运行异常"
      subTitle={error.message}
      extra={
        <Space direction="vertical" size={12}>
          <Typography.Text type="secondary">局部模块已被隔离，建议重试或刷新页面。</Typography.Text>
          <Button type="primary" onClick={resetErrorBoundary}>
            重试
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