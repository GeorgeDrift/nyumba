import React, { useState } from 'react';
import { X, User, Key, ArrowRight, Building } from 'lucide-react';
import { UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (name: string, role: UserRole) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [mode, setMode] = useState<'login' | 'role-select' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  if (!isOpen) return null;

  const handleRegisterStart = () => {
    setMode('role-select');
  };

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setMode('register');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth
    const role = mode === 'login' ? 'client' : (selectedRole || 'client');
    const name = formData.name || 'User';
    onLogin(name, role);
    onClose();
    // Reset state after close
    setTimeout(() => {
      setMode('login');
      setSelectedRole(null);
      setFormData({ name: '', email: '', password: '' });
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        
        {/* Background overlay */}
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose} aria-hidden="true"></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
          <div className="absolute top-0 right-0 pt-4 pr-4">
            <button
              type="button"
              className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
              onClick={onClose}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-serif font-bold text-gray-900" id="modal-title">
                {mode === 'login' && 'Welcome Back'}
                {mode === 'role-select' && 'Join Nyumba'}
                {mode === 'register' && `Register as ${selectedRole === 'client' ? 'Client' : 'Land Owner'}`}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {mode === 'login' && 'Sign in to your account to continue'}
                {mode === 'role-select' && 'Select how you want to use the platform'}
                {mode === 'register' && 'Create your account in seconds'}
              </p>
            </div>

            {mode === 'login' && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 text-left">Email</label>
                  <input
                    type="email"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-nyumba-500 focus:border-nyumba-500 sm:text-sm"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 text-left">Password</label>
                  <input
                    type="password"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-nyumba-500 focus:border-nyumba-500 sm:text-sm"
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-nyumba-600 hover:bg-nyumba-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-nyumba-500"
                >
                  Sign In
                </button>
                <div className="mt-4 text-center">
                  <button type="button" onClick={handleRegisterStart} className="text-sm text-nyumba-600 hover:text-nyumba-500">
                    Don't have an account? Register
                  </button>
                </div>
              </form>
            )}

            {mode === 'role-select' && (
              <div className="grid grid-cols-1 gap-4 mt-4">
                <button
                  onClick={() => handleRoleSelect('client')}
                  className="relative group p-6 border-2 border-gray-200 rounded-xl hover:border-nyumba-500 hover:bg-nyumba-50 transition-all text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <User className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">Client</h4>
                        <p className="text-sm text-gray-500">I want to find a home to buy or rent</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-nyumba-600" />
                  </div>
                </button>

                <button
                  onClick={() => handleRoleSelect('landowner')}
                  className="relative group p-6 border-2 border-gray-200 rounded-xl hover:border-nyumba-500 hover:bg-nyumba-50 transition-all text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                        <Building className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">Land Owner</h4>
                        <p className="text-sm text-gray-500">I want to list my property for rent or sale</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-nyumba-600" />
                  </div>
                </button>

                <div className="mt-4 text-center">
                  <button type="button" onClick={() => setMode('login')} className="text-sm text-gray-500 hover:text-gray-900">
                    Already have an account? Sign In
                  </button>
                </div>
              </div>
            )}

            {mode === 'register' && (
              <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                  <label className="block text-sm font-medium text-gray-700 text-left">Full Name</label>
                  <input
                    type="text"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-nyumba-500 focus:border-nyumba-500 sm:text-sm"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 text-left">Email</label>
                  <input
                    type="email"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-nyumba-500 focus:border-nyumba-500 sm:text-sm"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 text-left">Password</label>
                  <input
                    type="password"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-nyumba-500 focus:border-nyumba-500 sm:text-sm"
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-nyumba-600 hover:bg-nyumba-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-nyumba-500"
                >
                  Create Account
                </button>
                 <div className="mt-4 text-center space-x-4">
                  <button type="button" onClick={() => setMode('role-select')} className="text-sm text-gray-500 hover:text-gray-900">
                    Back to Role Selection
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
