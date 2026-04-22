import { Button } from 'antd';
import type { ButtonProps } from 'antd';

export type AppButtonTone = 'neutral' | 'cancel' | 'confirm' | 'agree' | 'reject' | 'info';

interface AppButtonProps extends Omit<ButtonProps, 'type' | 'danger' | 'variant'> {
  tone?: AppButtonTone;
}

const TONE_CLASS_MAP: Record<AppButtonTone, string> = {
  neutral:
    '!border-stone-300 !bg-white !text-stone-700 hover:!border-rust-red/40 hover:!text-rust-red active:!border-rust-red active:!text-rust-red disabled:!border-stone-200 disabled:!bg-stone-100 disabled:!text-stone-400',
  cancel:
    '!border-stone-300 !bg-white !text-stone-700 hover:!border-rust-red/40 hover:!text-rust-red active:!border-rust-red active:!text-rust-red disabled:!border-stone-200 disabled:!bg-stone-100 disabled:!text-stone-400',
  confirm:
    '!border-rust-red !bg-rust-red !text-white hover:!border-rust-red/90 hover:!bg-rust-red/90 hover:!text-white active:!border-rust-red-deep active:!bg-rust-red-deep active:!text-white disabled:!border-rust-red/40 disabled:!bg-rust-red/40 disabled:!text-white/80',
  agree:
    '!border-rust-red !bg-rust-red !text-white hover:!border-rust-red/90 hover:!bg-rust-red/90 hover:!text-white active:!border-rust-red-deep active:!bg-rust-red-deep active:!text-white disabled:!border-rust-red/40 disabled:!bg-rust-red/40 disabled:!text-white/80',
  reject:
    '!border-rust-red-deep !bg-rust-red-deep !text-white hover:!border-rust-red-deep/90 hover:!bg-rust-red-deep/90 hover:!text-white active:!border-[#5b1111] active:!bg-[#5b1111] active:!text-white disabled:!border-rust-red-deep/40 disabled:!bg-rust-red-deep/40 disabled:!text-white/80',
  info:
    '!border-industrial-slate !bg-industrial-slate !text-stone-100 hover:!border-industrial-slate/90 hover:!bg-industrial-slate/90 hover:!text-white active:!border-slate-900 active:!bg-slate-900 active:!text-white disabled:!border-slate-500 disabled:!bg-slate-500 disabled:!text-stone-200',
};

export const AppButton = ({ tone = 'neutral', className, ...rest }: AppButtonProps): JSX.Element => {
  const mergedClassName = [
    'rounded-md border px-4 py-1.5 font-medium shadow-none transition-colors duration-200 focus-visible:!outline-none focus-visible:!ring-2 focus-visible:!ring-rust-red/40',
    TONE_CLASS_MAP[tone],
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const buttonType = tone === 'neutral' || tone === 'cancel' ? 'default' : 'primary';

  return <Button {...rest} type={buttonType} className={mergedClassName} />;
};