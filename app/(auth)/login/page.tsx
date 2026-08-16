'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';

type AuthView = 'LOGIN' | 'REGISTER';
type UserRole = 'SUPER_ADMIN' | 'FACULTY_ADMIN' | 'TECHNICIAN' | 'RESEARCHER' | 'STUDENT';
type Faculty =  'HEALTH_SCIENCES'  | 'ENGINEERING'  | 'EDUCATION';

export default function AuthPage() {
  const [view, setView] = useState<AuthView>('LOGIN');

  // Form States
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('STUDENT');
  const [faculty, setFaculty] = useState<Faculty>('HEALTH_SCIENCES');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // UI Visibility States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const { loginMutation, registerMutation } = useAuth(() => {
    // Switch from Register to Sign In
    setView('LOGIN');

    // Show registration success message
    setRegistrationSuccess(true);

    // Clear registration-specific fields
    setFullName('');
    setEmail('');
    setFaculty('HEALTH_SCIENCES');
    setPassword('');
    setConfirmPassword('');

    // Keep username so the user knows which username to sign in with
  });
  const isLoginPending = loginMutation?.isPending ?? false;
  const isRegisterPending = registerMutation?.isPending ?? false;
  const isLoading = isLoginPending || isRegisterPending;

  // Validation Logic
  const isPasswordMatch = password === confirmPassword;

  const isFormInvalid =
    view === 'LOGIN'
      ? !username.trim() || !password.trim()
      : !username.trim() ||
        !fullName.trim() ||
        !email.trim() ||
        !faculty ||
        !password.trim() ||
        !confirmPassword.trim() ||
        !isPasswordMatch;

  const handleSwitchView = (targetView: AuthView) => {
    if (isLoading) return;
    setView(targetView);
    setRegistrationSuccess(false);

    // Clear fields cleanly on toggle
    setUsername('');
    setFullName('');
    setEmail('');
    setRole('STUDENT');
    setFaculty('HEALTH_SCIENCES');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormInvalid || isLoading) return;

    if (view === 'LOGIN') {
      loginMutation.mutate({
        username: username.trim(),
        password,
      });
    } else {
      registerMutation.mutate({
        username: username.trim(),
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        role,
        faculty,
        password,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center p-4 transition-colors duration-500">
      <div className="w-full max-w-md transition-all duration-300">

        {/* Logo & Branding */}
        <header className="text-center mb-6">
          <div
            className="inline-flex items-center justify-center w-16 h-16 bg-teal-500 rounded-xl mb-4 shadow-md shadow-teal-500/20 transform hover:scale-105 transition-transform duration-200"
            aria-hidden="true"
          >
            <span className="text-2xl text-white font-bold">◈</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-1">LIMS</h1>
          <p className="text-gray-600 text-sm">Laboratory Inventory Management System</p>
        </header>

        {/* Auth Container Card */}
        <main className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100/80 transition-all duration-300">

          {/* Custom Dual Switcher Tabs */}
          <div className="flex bg-gray-100 p-1 rounded-xl mb-6 border border-gray-200/50">
            <button
              type="button"
              onClick={() => handleSwitchView('LOGIN')}
              className={`flex-1 text-center py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                view === 'LOGIN'
                  ? 'bg-white text-teal-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleSwitchView('REGISTER')}
              className={`flex-1 text-center py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                view === 'REGISTER'
                  ? 'bg-white text-teal-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Register
            </button>
          </div>

          <h2 className="text-xl font-bold text-slate-800 mb-6 transition-all">
            {view === 'LOGIN' ? 'Welcome Back' : 'Create Enterprise Account'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name (Registration Only) */}
            {view === 'REGISTER' && (
              <div className="animate-in fade-in slide-in-from-top-3 duration-200">
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full Name
                </label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full focus-visible:ring-teal-500"
                  disabled={isLoading}
                  required
                />
              </div>
            )}

            {/* Username (Both) */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-1.5">
                Username
              </label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full focus-visible:ring-teal-500"
                disabled={isLoading}
                required
                autoComplete="username"
              />
            </div>

            {/* Email (Registration Only) */}
            {view === 'REGISTER' && (
              <div className="animate-in fade-in slide-in-from-top-3 duration-200">
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full focus-visible:ring-teal-500"
                  disabled={isLoading}
                  required={view === 'REGISTER'}
                  autoComplete="email"
                />
              </div>
            )}

            {/* Role Dropdown Selector (Registration Only) */}
            {view === 'REGISTER' && (
              <div className="animate-in fade-in slide-in-from-top-3 duration-200">
                <label htmlFor="role" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Role
                </label>
                <div className="relative">
                  <select
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    disabled={isLoading}
                    className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent appearance-none cursor-pointer pr-10 text-slate-800"
                  >
                    <option value="SUPER_ADMIN">Super Admin</option>
                    <option value="FACULTY_ADMIN">Faculty Admin</option>
                    <option value="TECHNICIAN">Technician</option>
                    <option value="RESEARCHER">Researcher</option>
                    <option value="STUDENT">Student</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            )}

            {/* Faculty Dropdown Selector (Registration Only) */}
            {view === 'REGISTER' && (
              <div className="animate-in fade-in slide-in-from-top-3 duration-200">
                <label
                  htmlFor="faculty"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Faculty
                </label>

                <div className="relative">
                  <select
                    id="faculty"
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value as Faculty)}
                    disabled={isLoading}
                    required
                    className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent appearance-none cursor-pointer pr-10 text-slate-800"
                  >
                    <option value="HEALTH_SCIENCES">
                      Health Sciences
                    </option>

                    <option value="ENGINEERING">
                      Engineering
                    </option>

                    <option value="EDUCATION">
                      Education
                    </option>
                  </select>

                  <ChevronDown className="absolute right-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            )}

            {/* Password (Both) */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter secure password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-10 focus-visible:ring-teal-500"
                  disabled={isLoading}
                  required
                  autoComplete={view === 'LOGIN' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 animate-in fade-in duration-200" />
                  ) : (
                    <Eye className="h-5 w-5 animate-in fade-in duration-200" />
                  )}
                </button>
              </div>
            </div>

           {/* Confirm Password (Registration Only) */}
           {view === 'REGISTER' && (
             <div className="animate-in fade-in slide-in-from-top-3 duration-200">
               <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-1.5">
                 Confirm Password
               </label>
               <div className="relative">
                 <Input
                   id="confirmPassword"
                   type={showConfirmPassword ? 'text' : 'password'}
                   placeholder="Confirm password"
                   value={confirmPassword}
                   onChange={(e) => setConfirmPassword(e.target.value)}
                   className={`w-full pr-10 focus-visible:ring-teal-500 ${
                     confirmPassword && !isPasswordMatch ? 'border-red-300 focus-visible:ring-red-500' : ''
                   }`}
                   disabled={isLoading}
                   required={view === 'REGISTER'}
                   autoComplete="new-password"
                 />
                 <button
                   type="button"
                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                   className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 transition-colors"
                   aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                 >
                   {showConfirmPassword ? (
                     <EyeOff className="h-5 w-5 animate-in fade-in duration-200" />
                   ) : (
                     <Eye className="h-5 w-5 animate-in fade-in duration-200" />
                   )}
                 </button>
               </div>
               {confirmPassword && !isPasswordMatch && (
                 <p className="text-xs text-red-500 mt-1">Passwords do not match.</p>
               )}
             </div>
           )}

           {/* Error Announcements */}
           {registrationSuccess && view === 'LOGIN' && (
             <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
               Account created successfully. Please sign in to continue.
             </div>
           )}
           {view === 'LOGIN' && loginMutation?.isError && (
             <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
               Invalid credentials. Please try again.
             </div>
           )}
           {view === 'REGISTER' && registerMutation?.isError && (
             <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
               {registerMutation.error?.message || 'Registration failed. Username or email taken.'}
             </div>
           )}

            {/* Submit Action */}
            <Button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg font-medium shadow-md shadow-teal-600/10 active:scale-[0.98] transition-all"
              disabled={isLoading || isFormInvalid}
            >
              {isLoading && <LoadingSpinner className="mr-2 h-4 w-4" />}
              {view === 'LOGIN'
                ? isLoading
                  ? 'Signing in...'
                  : 'Sign In'
                : isLoading
                ? 'Creating Account...'
                : 'Register Account'}
            </Button>
          </form>

         {/* Contextual Footer Panels */}
          {view === 'LOGIN' && (
            <div className="mt-6 pt-6 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-500 mb-1"> © 2026 Stargenic Enterprise</p>
              {/*<p className="text-xs font-mono text-gray-600 bg-gray-50 py-1.5 px-3 rounded-md inline-block border border-gray-200/60">
                Username: <span className="font-semibold text-slate-700">admin</span> | Password:{' '}
                <span className="font-semibold text-slate-700">admin123</span>
              </p>*/}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}