import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../shared/Navbar';

const CourseModulesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Course Modules</h1>
          <p className="text-gray-600">Access recorded workshops, lectures, and learning resources.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default CourseModulesPage;