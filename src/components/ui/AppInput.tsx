import { Input } from 'antd';
import type { InputProps } from 'antd';

import { FIELD_BASE_CLASS, FIELD_FOCUS_CLASS } from './fieldStyles';

interface AppInputProps extends InputProps {
  fullWidth?: boolean;
}

export const AppInput = ({ className, fullWidth = true, ...rest }: AppInputProps): JSX.Element => {
  return (
    <Input
      {...rest}
      className={[
        FIELD_BASE_CLASS,
        FIELD_FOCUS_CLASS,
        '[&.ant-input-focused]:!border-rust-red [&.ant-input-focused]:!shadow-none',
        fullWidth ? 'w-full' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};

export const AppSearchInput = ({ className, fullWidth = true, ...rest }: AppInputProps): JSX.Element => {
  return (
    <Input.Search
      {...rest}
      className={[
        FIELD_BASE_CLASS,
        FIELD_FOCUS_CLASS,
        '[&_.ant-input:focus]:!border-rust-red [&_.ant-input-focused]:!border-rust-red [&_.ant-input-affix-wrapper-focused]:!border-rust-red [&_.ant-input-affix-wrapper-focused]:!shadow-none [&_.ant-input-search-button]:!border-rust-red [&_.ant-input-search-button]:!bg-rust-red [&_.ant-input-search-button]:!text-white [&_.ant-input-search-button:hover]:!border-rust-red/90 [&_.ant-input-search-button:hover]:!bg-rust-red/90 [&_.ant-input-search-button:active]:!border-rust-red-deep [&_.ant-input-search-button:active]:!bg-rust-red-deep',
        fullWidth ? 'w-full' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};

export const AppPasswordInput = ({ className, fullWidth = true, ...rest }: AppInputProps): JSX.Element => {
  return (
    <Input.Password
      {...rest}
      className={[
        FIELD_BASE_CLASS,
        FIELD_FOCUS_CLASS,
        '[&.ant-input-affix-wrapper-focused]:!border-rust-red [&.ant-input-affix-wrapper-focused]:!shadow-none',
        fullWidth ? 'w-full' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};