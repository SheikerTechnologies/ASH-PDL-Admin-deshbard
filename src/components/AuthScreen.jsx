/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Lock, ShieldCheck, Home, Eye, EyeOff } from 'lucide-react';
import axiosInstance from '../api/axios';

export default function AuthScreen({ onLoginSuccess }) {
  const [loading, setLoading] = useState(false);
  const [isSetupMode, setIsSetupMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  

  

 const handleLogin = async (e) => {
  e.preventDefault();

  setError("");
  setSuccess("");
  setLoading(true);

  try {
    await axiosInstance.post("/login", {
      email,
      password,
    });

    const verify = await axiosInstance.get("/verify-token");

    
    if (verify.data.success) {
      onLoginSuccess(verify.data.user);
      setEmail("");
setPassword("");
    }
  } catch (err) {
    setError(
      err.response?.data?.message || "Login failed."
    );
  } finally {
    setLoading(false);
  }
};

  const handleSetup = async (e) => {
  e.preventDefault();

  setError("");
  setSuccess("");
  setLoading(true);

  try {
    const { data } = await axiosInstance.post("/create-admin", {
      email,
      password,
      setupKey: secretKey,
    });

    setSuccess(data.message);

    setIsSetupMode(false);
    setPassword("");
    setSecretKey("");
    setEmail("");
setPassword("");
setSecretKey("");
  } catch (err) {
    setError(
      err.response?.data?.message || "Setup failed."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div id="auth-screen-container" className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative font-sans">
      
      {/* Brand Header */}
      <div className="mb-8 flex flex-col items-center text-center select-none">
        <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center shadow-md mb-3">
          <Home className="w-6 h-6 text-slate-950" />
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Apex Portal
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Property Portfolio & Project Administration
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="mb-6 flex justify-between items-center border-b border-slate-800 pb-3">
          <h2 className="text-base font-semibold text-white">
            {isSetupMode ? 'Admin Setup' : 'Sign In'}
          </h2>
          <span className="text-[10px] bg-slate-850 text-slate-400 px-2 py-0.5 rounded font-mono">
            {isSetupMode ? 'Setup' : 'Secure'}
          </span>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-950/40 border border-red-800 text-red-300 rounded-xl text-xs">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-indigo-950/40 border border-indigo-800 text-indigo-300 rounded-xl text-xs">
            {success}
          </div>
        )}

        {!isSetupMode ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-slate-300 text-xs font-medium mb-1 tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                      disabled={loading}

                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 text-white rounded-xl placeholder:text-slate-650 focus:outline-none focus:border-indigo-500 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 text-xs font-medium mb-1 tracking-wide">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                      disabled={loading}

                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-9 py-2 bg-slate-950 border border-slate-800 text-white rounded-xl placeholder:text-slate-650 focus:outline-none focus:border-indigo-500 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

           <button
    type="submit"
    disabled={loading}
     className="w-full py-2.5 bg-indigo-500 text-slate-950 font-semibold text-xs rounded-xl hover:bg-indigo-400 active:scale-[0.99] transition-all cursor-pointer mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
>
    {loading ? "Signing In..." : "Sign In"}
</button>
          </form>
        ) : (
          <form onSubmit={handleSetup} className="space-y-4">
            <div>
              <label className="block text-slate-300 text-xs font-medium mb-1 tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                      disabled={loading}

                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 text-white rounded-xl placeholder:text-slate-650 focus:outline-none focus:border-indigo-500 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 text-xs font-medium mb-1 tracking-wide">
                Configure Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                      disabled={loading}

                  placeholder="min 5 chars"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-9 py-2 bg-slate-950 border border-slate-800 text-white rounded-xl placeholder:text-slate-650 focus:outline-none focus:border-indigo-500 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 text-xs font-medium mb-1 tracking-wide flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Secret Key
              </label>
              <input
                type="password"
                    disabled={loading}

                required
                placeholder="Enter secret key"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs"
              />
              
            </div>

            <button
    type="submit"
    disabled={loading}
     className="w-full py-2.5 bg-indigo-500 text-slate-950 font-semibold text-xs rounded-xl hover:bg-indigo-400 active:scale-[0.99] transition-all cursor-pointer mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
>
    {loading ? "Creating..." : "Initialize Profile"}
</button>
          </form>
        )}

        <div className="mt-6 text-center text-[10px]">
          
          
          <button
            type="button"
    disabled={loading}
    onClick={() => {
       setIsSetupMode(!isSetupMode);
setError("");
setSuccess("");
setEmail("");
setPassword("");
setSecretKey("");

    }}
            className="text-slate-400 hover:text-indigo-400 text-sm transition-colors py-1 px-2 hover:bg-slate-800/50 rounded"
          >
            {isSetupMode ? 'Back to Sign In' : 'Setup Admin Profile'}
          </button>
        </div>
      </div>

      
    </div>
  );
}
