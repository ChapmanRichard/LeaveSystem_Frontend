import { AppRouter } from '@/router/AppRouter';

import { AppErrorBoundary } from '@/components/AppErrorBoundary';

export const App = (): JSX.Element => {
  return (
    <AppErrorBoundary>
      <AppRouter />
    </AppErrorBoundary>
  );
};