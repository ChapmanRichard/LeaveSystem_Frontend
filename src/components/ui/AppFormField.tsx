import type { ReactNode } from 'react';

import { Form } from 'antd';
import type { FormItemProps } from 'antd';

interface AppFormFieldProps extends FormItemProps {
  children: ReactNode;
}

export const AppFormField = ({ children, className, ...rest }: AppFormFieldProps): JSX.Element => {
  return (
    <Form.Item
      {...rest}
      className={[
        '[&_.ant-form-item-label>label]:text-stone-700 [&_.ant-form-item-label>label]:font-medium',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Form.Item>
  );
};