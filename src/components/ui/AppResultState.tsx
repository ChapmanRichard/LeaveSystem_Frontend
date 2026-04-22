import { Result } from 'antd';
import type { ResultProps } from 'antd';

import { AppButton } from './AppButton';

interface AppResultStateProps extends Omit<ResultProps, 'extra'> {
  actionLabel?: string;
  onAction?: () => void;
}

export const AppResultState = ({ actionLabel, onAction, ...rest }: AppResultStateProps): JSX.Element => {
  return (
    <Result
      {...rest}
      title={<span className="text-stone-900">{rest.title}</span>}
      subTitle={<span className="text-stone-600">{rest.subTitle}</span>}
      extra={
        actionLabel ? (
          <AppButton tone="confirm" onClick={onAction}>
            {actionLabel}
          </AppButton>
        ) : undefined
      }
    />
  );
};