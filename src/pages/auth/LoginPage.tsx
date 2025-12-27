
import React from 'react';
import LoginForm from '@/components/auth/LoginForm';

const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">BookingApp</h1>
          <p className="text-muted-foreground">
            Your universal appointment scheduling platform
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
