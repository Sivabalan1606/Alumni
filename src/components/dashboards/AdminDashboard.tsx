import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  GraduationCap, 
  Calendar, 
  Download,
  TrendingUp,
  Activity,
  FileText,
  Settings
} from 'lucide-react';
import Navbar from '../shared/Navbar';
import { useAuth } from '../../contexts/AuthContext';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Students', value: '1,245', icon: Users, color: 'blue', trend: '+5.2%' },
    { label: 'Active Alumni', value: '832', icon: GraduationCap, color: 'green', trend: '+12.1%' },
    { label: 'Events This Month', value: '24', icon: Calendar, color: 'purple', trend: '+8.3%' },
    { label: 'Total Downloads', value: '4,567', icon: Download, color: 'orange', trend: '+15.7%' }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'user',
      title: 'New student registration',
      description: '15 new students joined this week',
      time: '2 hours ago'
    },
    {
      id: '2',
      type: 'event',
      title: 'Alumni event created',
      description: 'Tech Career Guidance Session scheduled',
      time: '5 hours ago'
    },
    {
      id: '3',
      type: 'report',
      title: 'Monthly report generated',
      description: 'Student engagement report is ready',
      time: '1 day ago'
    }
  ];

  const managementActions = [
    { label: 'View All Students', icon: Users, color: 'blue', count: '1,245' },
    { label: 'Manage Alumni', icon: GraduationCap, color: 'green', count: '832' },
    { label: 'Event Management', icon: Calendar, color: 'purple', count: '24' },
    { label: 'Generate Reports', icon: FileText, color: 'orange', count: '12' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user?.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
              <p className="text-gray-600">{user?.collegeName}</p>
              <div className="flex items-center gap-2 mt-1">
                <Settings className="w-4 h-4 text-purple-500" />
                <span className="text-sm text-purple-600 font-medium">System Administrator</span>
              </div>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`p-4 rounded-xl border-2 ${
                  stat.color === 'blue' ? 'border-blue-200 bg-blue-50' :
                  stat.color === 'green' ? 'border-green-200 bg-green-50' :
                  stat.color === 'purple' ? 'border-purple-200 bg-purple-50' :
                  'border-orange-200 bg-orange-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={`w-5 h-5 ${
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'purple' ? 'text-purple-600' :
                    'text-orange-600'
                  }`} />
                  <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {stat.trend}
                  </span>
                </div>
                <p className={`text-2xl font-bold mb-1 ${
                  stat.color === 'blue' ? 'text-blue-700' :
                  stat.color === 'green' ? 'text-green-700' :
                  stat.color === 'purple' ? 'text-purple-700' :
                  'text-orange-700'
                }`}>
                  {stat.value}
                </p>
                <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Management Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4">Management Actions</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {managementActions.map((action, index) => (
                  <motion.button
                    key={action.label}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 hover:shadow-md transition-all ${
                      action.color === 'blue' ? 'border-blue-200 hover:border-blue-300 hover:bg-blue-50' :
                      action.color === 'green' ? 'border-green-200 hover:border-green-300 hover:bg-green-50' :
                      action.color === 'purple' ? 'border-purple-200 hover:border-purple-300 hover:bg-purple-50' :
                      'border-orange-200 hover:border-orange-300 hover:bg-orange-50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        action.color === 'blue' ? 'bg-blue-100' :
                        action.color === 'green' ? 'bg-green-100' :
                        action.color === 'purple' ? 'bg-purple-100' :
                        'bg-orange-100'
                      }`}>
                        <action.icon className={`w-5 h-5 ${
                          action.color === 'blue' ? 'text-blue-600' :
                          action.color === 'green' ? 'text-green-600' :
                          action.color === 'purple' ? 'text-purple-600' :
                          'text-orange-600'
                        }`} />
                      </div>
                      <span className="font-semibold text-gray-700">{action.label}</span>
                    </div>
                    <span className={`text-sm font-bold px-2 py-1 rounded-full ${
                      action.color === 'blue' ? 'bg-blue-200 text-blue-700' :
                      action.color === 'green' ? 'bg-green-200 text-green-700' :
                      action.color === 'purple' ? 'bg-purple-200 text-purple-700' :
                      'bg-orange-200 text-orange-700'
                    }`}>
                      {action.count}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Recent Activities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activities</h2>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className={`p-2 rounded-lg flex-shrink-0 ${
                      activity.type === 'user' ? 'bg-blue-100' :
                      activity.type === 'event' ? 'bg-green-100' :
                      'bg-purple-100'
                    }`}>
                      {activity.type === 'user' && <Users className="w-5 h-5 text-blue-600" />}
                      {activity.type === 'event' && <Calendar className="w-5 h-5 text-green-600" />}
                      {activity.type === 'report' && <FileText className="w-5 h-5 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-800">{activity.title}</h3>
                      <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* System Status */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-green-500" />
                <h3 className="text-lg font-semibold text-gray-800">System Status</h3>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Server Status', status: 'Online', color: 'green' },
                  { label: 'Database', status: 'Healthy', color: 'green' },
                  { label: 'Email Service', status: 'Active', color: 'green' },
                  { label: 'Backup', status: 'Completed', color: 'blue' }
                ].map((item, index) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{item.label}</span>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      item.color === 'green' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Reports */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Reports</h3>
              <div className="space-y-3">
                {[
                  { title: 'Student Engagement', value: '87%' },
                  { title: 'Alumni Activity', value: '92%' },
                  { title: 'Event Attendance', value: '78%' },
                  { title: 'Platform Usage', value: '95%' }
                ].map((report, index) => (
                  <div key={report.title} className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                    <span className="text-sm font-medium text-gray-700">{report.title}</span>
                    <span className="text-sm font-bold text-blue-600">{report.value}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Download Full Report
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;