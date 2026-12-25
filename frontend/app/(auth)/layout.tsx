import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Daybook - Sign In',
  description: 'Sign in to your Daybook account',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-shell">
      {children}
    </div>
  );
}
