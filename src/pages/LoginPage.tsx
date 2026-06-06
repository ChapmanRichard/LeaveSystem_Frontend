import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Form, Typography } from 'antd';
import { Factory, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';

import { getApiErrorMessage } from '@/api/apiError';
import { AppButton, AppCard, AppFormField, AppInput, AppPasswordInput, appToast } from '@/components/ui';
import { saveAuthToken, useLoginMutation, useRegisterMutation } from '@/hooks/useAuth';

type AuthMode = 'login' | 'register';

interface AuthFormValues {
  username: string;
  password: string;
}

const AUTH_FORM_INITIAL_VALUES: AuthFormValues = {
  username: 'E1001',
  password: '123456',
};

export const LoginPage = (): JSX.Element => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [form] = Form.useForm<AuthFormValues>();
  const navigate = useNavigate();
  const loginMutation = useLoginMutation();
  const registerMutation = useRegisterMutation();

  const isSubmitting = loginMutation.isPending || registerMutation.isPending;

  const modeContent = useMemo(() => {
    return mode === 'login'
      ? {
          title: 'User Sign In',
          description: 'Use the backend Auth login endpoint to issue a JWT token.',
          submitLabel: 'SIGN IN',
          switchLabel: 'Create employee account',
        }
      : {
          title: 'Register Employee',
          description: 'Create a basic employee account through the backend register endpoint.',
          submitLabel: 'REGISTER',
          switchLabel: 'Back to sign in',
        };
  }, [mode]);

  const handleFinish = async (values: AuthFormValues): Promise<void> => {
    try {
      if (mode === 'login') {
        const result = await loginMutation.mutateAsync(values);
        saveAuthToken(result.token);
        appToast.success('Login successful');
        navigate('/ui-kit', { replace: true });
        return;
      }

      await registerMutation.mutateAsync(values);
      appToast.success('Registration successful. Please sign in.');
      setMode('login');
      form.setFieldsValue({ password: '' });
    } catch (error) {
      appToast.error(getApiErrorMessage(error, mode === 'login' ? 'Login failed' : 'Registration failed'));
    }
  };

  const handleModeSwitch = (): void => {
    setMode((currentMode) => (currentMode === 'login' ? 'register' : 'login'));
  };

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-8 text-stone-900 md:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <section className="space-y-8 rounded-md border border-stone-300 bg-industrial-slate p-8 text-stone-100 shadow-none">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-md border border-rust-red/60 bg-rust-red text-white">
              <Factory size={28} aria-hidden="true" />
            </div>
            <div>
              <Typography.Title level={2} className="!mb-1 !text-stone-50">
                AskLeave
              </Typography.Title>
              <Typography.Text className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-300">
                Rust Red Auth Console
              </Typography.Text>
            </div>
          </div>

          <div className="max-w-2xl space-y-4">
            <Typography.Title className="!mb-0 !text-4xl !font-black !leading-tight !text-white md:!text-5xl">
              Industrial leave management starts with verified access.
            </Typography.Title>
            <Typography.Paragraph className="!mb-0 !text-base !leading-7 !text-stone-300">
              The page is generated from the backend Auth contract and only calls the login/register endpoints through the unified HTTP client.
            </Typography.Paragraph>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              ['JWT TOKEN', 'Backend issued bearer token'],
              ['MYSQL USER', 'root / LeaveSystem'],
              ['AUTH ONLY', 'Login and register exposed'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-sm border border-slate-600 bg-slate-900/40 p-4">
                <div className="text-xs font-black uppercase tracking-[0.18em] text-rust-red">{title}</div>
                <div className="mt-2 text-sm text-stone-300">{description}</div>
              </div>
            ))}
          </div>
        </section>

        <AppCard highlight className="border-stone-300">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <Typography.Text className="text-xs font-black uppercase tracking-[0.2em] text-rust-red">Authentication</Typography.Text>
              <Typography.Title level={3} className="!mb-2 !mt-2 !text-stone-900">
                {modeContent.title}
              </Typography.Title>
              <Typography.Paragraph className="!mb-0 !text-stone-600">{modeContent.description}</Typography.Paragraph>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-stone-300 bg-stone-50 text-rust-red">
              <ShieldCheck size={24} aria-hidden="true" />
            </div>
          </div>

          <Form<AuthFormValues>
            form={form}
            layout="vertical"
            initialValues={AUTH_FORM_INITIAL_VALUES}
            onFinish={(values) => void handleFinish(values)}
            requiredMark={false}
          >
            <AppFormField
              label="Username"
              name="username"
              rules={[{ required: true, message: 'Username is required' }]}
            >
              <AppInput prefix={<UserRound size={16} aria-hidden="true" />} placeholder="E1001" autoComplete="username" />
            </AppFormField>

            <AppFormField
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Password is required' }]}
            >
              <AppPasswordInput
                prefix={<LockKeyhole size={16} aria-hidden="true" />}
                placeholder="Enter password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
            </AppFormField>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <AppButton tone="confirm" htmlType="submit" loading={isSubmitting} disabled={isSubmitting} className="min-w-36">
                {modeContent.submitLabel}
              </AppButton>
              <AppButton tone="neutral" htmlType="button" onClick={handleModeSwitch} disabled={isSubmitting}>
                {modeContent.switchLabel}
              </AppButton>
            </div>
          </Form>
        </AppCard>
      </div>
    </main>
  );
};