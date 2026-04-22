import { Navigate, Route, Routes } from 'react-router-dom';

import { AdminLayout } from '@/layouts/AdminLayout';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { UiKitPage } from '@/pages/UiKitPage';

export const AppRouter = (): JSX.Element => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="/ui-kit" replace />} />
        <Route path="ui-kit" element={<UiKitPage />} />
      </Route>
      <Route path="/home" element={<Navigate to="/ui-kit" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};