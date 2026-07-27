import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/api';
import { Lock, Mail, AlertCircle, ArrowLeft, ShieldCheck } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState<string>('admin@srikanthdental.com');
  const [password, setPassword] = useState<string>('Admin@12345');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await authService.login({ email, password });
      if (res.success && res.token && res.user) {
        login(res.token, res.user);
        navigate('/admin/doctors');
      } else {
        setError(res.message || 'Login failed.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials or server unavailable.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-hospital-600/20 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10 space-y-6">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Main Hospital Website</span>
        </Link>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-hospital-700 to-gold-500 mx-auto flex items-center justify-center text-white font-extrabold text-2xl shadow-lg">
            S
          </div>
          <h2 className="text-2xl font-extrabold text-white">Hospital Admin Portal</h2>
          <p className="text-xs text-slate-400">Secure access for Srikanth Dental Hospital administrators</p>
        </div>

        {error && (
          <div className="bg-red-950/80 border border-red-800 text-red-300 text-xs p-3 rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 bg-slate-950 text-white border border-slate-800 rounded-xl p-3 focus:border-hospital-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 bg-slate-950 text-white border border-slate-800 rounded-xl p-3 focus:border-hospital-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="bg-hospital-950/60 p-3 rounded-xl border border-hospital-900 text-[11px] text-slate-400 space-y-1">
            <p className="font-bold text-gold-400">🔑 Demo Admin Credentials:</p>
            <p>Email: <strong className="text-white">admin@srikanthdental.com</strong></p>
            <p>Password: <strong className="text-white">Admin@12345</strong></p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-hospital-700 to-hospital-600 hover:from-hospital-600 hover:to-hospital-500 text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to Admin Dashboard →'}
          </button>
        </form>
      </div>
    </div>
  );
};
