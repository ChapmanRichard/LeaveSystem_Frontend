import { message } from 'antd';

const TOAST_DURATION_SECONDS = 2;

export const appToast = {
  success: (content: string): void => {
    void message.success({ content, duration: TOAST_DURATION_SECONDS });
  },
  error: (content: string): void => {
    void message.error({ content, duration: TOAST_DURATION_SECONDS });
  },
  info: (content: string): void => {
    void message.info({ content, duration: TOAST_DURATION_SECONDS });
  },
  warning: (content: string): void => {
    void message.warning({ content, duration: TOAST_DURATION_SECONDS });
  },
};