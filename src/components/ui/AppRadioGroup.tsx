import { Radio } from 'antd';
import type { RadioGroupProps } from 'antd';

export const AppRadioGroup = ({ className, ...rest }: RadioGroupProps): JSX.Element => {
  return (
    <Radio.Group
      {...rest}
      className={[
        '[&_.ant-radio-wrapper]:text-stone-700 [&_.ant-radio-wrapper]:transition-colors [&_.ant-radio-wrapper]:duration-200 [&_.ant-radio-wrapper:hover]:text-rust-red [&_.ant-radio-checked_.ant-radio-inner]:!border-rust-red [&_.ant-radio-checked_.ant-radio-inner]:!bg-rust-red [&_.ant-radio-inner]:!border-stone-400',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};