import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Building, Key, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface AdminLoginData {
  collegeName: string;
  collegeCode: string;
  password: string;
}

const schema = yup.object({
  collegeName: yup.string().required('College name is required'),
  collegeCode: yup.string().required('College code is required'),
  password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters')
});

const AdminLogin: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const selectedCollege = JSON.parse(localStorage.getItem('selectedCollege') || '{}');

  const { register, handleSubmit, formState: { errors } } = useForm<AdminLoginData>({
    resolver: yupResolver(schema),
    defaultValues: {
      collegeName: selectedCollege.name || '',
      collegeCode: selectedCollege.code || ''
    }
  });

  const onSubmit = async (data: AdminLoginData) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create user object
    const user = {
      id: '3',
      name: 'Admin User',
      email: 'admin@college.edu',
      role: 'admin' as const,
      collegeCode: data.collegeCode,
      collegeName: data.collegeName
    };
    
    login(user);
    navigate('/dashboard/admin');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 py-8 px-4">
      <motion.div
        className="max-w-md mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Back Button */}
        <button
          onClick={() => navigate('/college-selection')}
          className="flex items-center gap-2 text-purple-600 hover:text-purple-800 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to College Selection
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-4">👩‍💼</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Login</h1>
          <p className="text-gray-600">College Management Portal</p>
        </div>

        {/* Login Form */}
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-2xl shadow-xl p-8 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {/* College Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">College Name</label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                {...register('collegeName')}
                type="text"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50"
                placeholder="College name"
                readOnly
              />
            </div>
            {errors.collegeName && <p className="text-red-500 text-sm mt-1">{errors.collegeName.message}</p>}
          </div>

          {/* College Code Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">College Code</label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                {...register('collegeCode')}
                type="text"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50"
                placeholder="College code"
                readOnly
              />
            </div>
            {errors.collegeCode && <p className="text-red-500 text-sm mt-1">{errors.collegeCode.message}</p>}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                {...register('password')}
                type="password"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all"
                placeholder="Enter admin password"
              />
            </div>
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            className="w-full bg-purple-600 text-white py-4 rounded-xl font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Signing In...
              </div>
            ) : (
              'Sign In as Admin'
            )}
          </motion.button>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;