import { Checkbox } from 'antd';
import type { CheckboxProps } from 'antd';
import type { CheckboxGroupProps } from 'antd/es/checkbox';

interface AppCheckboxProps extends CheckboxProps {
  className?: string;
}

export const AppCheckbox = ({ className, ...rest }: AppCheckboxProps): JSX.Element => {
  return (
    <Checkbox
      {...rest}
      className={[
        'text-stone-700 transition-colors duration-200 hover:text-rust-red [&_.ant-checkbox-inner]:!border-stone-400 [&_.ant-checkbox-checked_.ant-checkbox-inner]:!border-rust-red [&_.ant-checkbox-checked_.ant-checkbox-inner]:!bg-rust-red [&_.ant-checkbox-indeterminate_.ant-checkbox-inner]:!border-rust-red [&_.ant-checkbox-indeterminate_.ant-checkbox-inner]:!bg-rust-red',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};

export const AppCheckboxGroup = ({ className, ...rest }: CheckboxGroupProps): JSX.Element => {
  return (
    <Checkbox.Group
      {...rest}
      className={[
        '[&_.ant-checkbox-wrapper]:text-stone-700 [&_.ant-checkbox-wrapper]:transition-colors [&_.ant-checkbox-wrapper]:duration-200 [&_.ant-checkbox-wrapper:hover]:text-rust-red [&_.ant-checkbox-inner]:!border-stone-400 [&_.ant-checkbox-checked_.ant-checkbox-inner]:!border-rust-red [&_.ant-checkbox-checked_.ant-checkbox-inner]:!bg-rust-red',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};