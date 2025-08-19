
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-neutral-900">
      <div className="w-full max-w-md mx-auto">
         <div className="flex items-center justify-center mb-8">
            <h1 className="text-4xl font-black tracking-tighter text-white">
              MAJH<span className="text-brand-accent">.</span>EVENTS
            </h1>
          </div>
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-center text-white mb-2">Welcome Back</h2>
          <p className="text-center text-neutral-400 mb-6">Login to continue your journey.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-300">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full bg-neutral-700 border-neutral-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 block w-full bg-neutral-700 border-neutral-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary" />
            </div>
            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-neutral-800 text-neutral-400">Or continue with</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
              <Button variant="secondary">Twitch</Button>
              <Button variant="secondary">Google</Button>
          </div>
           <p className="text-sm text-center text-neutral-400 mt-6">
                Don't have an account? <a href="#" className="font-medium text-brand-accent hover:underline">Sign up</a>
            </p>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
