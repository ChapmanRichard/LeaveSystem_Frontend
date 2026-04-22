import { DatePicker } from 'antd';
import type { DatePickerProps } from 'antd';

import { FIELD_BASE_CLASS, FIELD_DATE_CLASS, FIELD_FOCUS_CLASS } from './fieldStyles';

export const AppDatePicker = ({ className, ...rest }: DatePickerProps): JSX.Element => {
  return (
    <DatePicker
      {...rest}
      placement={rest.placement ?? 'bottomLeft'}
      className={[
        FIELD_BASE_CLASS,
        FIELD_FOCUS_CLASS,
        FIELD_DATE_CLASS,
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
};