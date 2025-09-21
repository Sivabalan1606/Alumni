import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Users, 
  Calendar, 
  MessageSquare, 
  Briefcase,
  Award,
  BookOpen,
  TrendingUp
} from 'lucide-react';
import Navbar from '../shared/Navbar';
import { useAuth } from '../../contexts/AuthContext';

const AlumniDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Students Mentored', value: '24', icon: Users, color: 'blue' },
    { label: 'Events Created', value: '8', icon: Calendar, color: 'green' },
    { label: 'Messages', value: '156', icon: MessageSquare, color: 'purple' },
    { label: 'Jobs Posted', value: '3', icon: Briefcase, color: 'orange' }
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'message',
      title: 'New message from John Doe',
      time: '2 hours ago',
      description: 'Thanks for the career guidance session!'
    },
    {
      id: '2',
      type: 'event',
      title: 'Tech Talk scheduled',
      time: '1 day ago',
      description: 'Your upcoming event has 45 registrations'
    },
    {
      id: '3',
      type: 'mentorship',
      title: 'New mentorship request',
      time: '2 days ago',
      description: 'Sarah wants guidance on software development'
    }
  ];

  const quickActions = [
    { label: 'Create Event', icon: Plus, color: 'blue' },
    { label: 'Post Internship', icon: Briefcase, color: 'green' },
    { label: 'Share Knowledge', icon: BookOpen, color: 'purple' },
    { label: 'View Analytics', icon: TrendingUp, color: 'orange' }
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
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user?.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Welcome back, {user?.name}!</h1>
              <p className="text-gray-600">{user?.collegeName} Alumni</p>
              <div className="flex items-center gap-2 mt-1">
                <Award className="w-4 h-4 text-yellow-500" />
                <span className="text-sm text-yellow-600 font-medium">Top Mentor</span>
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
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`w-5 h-5 ${
                    stat.color === 'blue' ? 'text-blue-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'purple' ? 'text-purple-600' :
                    'text-orange-600'
                  }`} />
                  <span className={`text-2xl font-bold ${
                    stat.color === 'blue' ? 'text-blue-700' :
                    stat.color === 'green' ? 'text-green-700' :
                    stat.color === 'purple' ? 'text-purple-700' :
                    'text-orange-700'
                  }`}>
                    {stat.value}
                  </span>
                </div>
                <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <motion.button
                    key={action.label}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 hover:shadow-md transition-all ${
                      action.color === 'blue' ? 'border-blue-200 hover:border-blue-300 hover:bg-blue-50' :
                      action.color === 'green' ? 'border-green-200 hover:border-green-300 hover:bg-green-50' :
                      action.color === 'purple' ? 'border-purple-200 hover:border-purple-300 hover:bg-purple-50' :
                      'border-orange-200 hover:border-orange-300 hover:bg-orange-50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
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
                      activity.type === 'message' ? 'bg-purple-100' :
                      activity.type === 'event' ? 'bg-green-100' :
                      'bg-blue-100'
                    }`}>
                      {activity.type === 'message' && <MessageSquare className="w-5 h-5 text-purple-600" />}
                      {activity.type === 'event' && <Calendar className="w-5 h-5 text-green-600" />}
                      {activity.type === 'mentorship' && <Users className="w-5 h-5 text-blue-600" />}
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
            {/* Mentorship Requests */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Mentorship Requests</h3>
              <div className="space-y-4">
                {[
                  { name: 'Alex Kumar', field: 'Software Development', avatar: 'AK' },
                  { name: 'Priya Sharma', field: 'Data Science', avatar: 'PS' },
                  { name: 'Rahul Singh', field: 'Product Management', avatar: 'RS' }
                ].map((request, index) => (
                  <div key={request.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {request.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{request.name}</p>
                        <p className="text-sm text-gray-500">{request.field}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-1 text-green-600 hover:bg-green-50 rounded">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Upcoming Events</h3>
              <div className="space-y-4">
                {[
                  { title: 'Tech Career Session', date: 'Jan 20', attendees: 145 },
                  { title: 'Startup Workshop', date: 'Jan 25', attendees: 89 }
                ].map((event, index) => (
                  <div key={event.title} className="p-4 rounded-xl border border-gray-200">
                    <h4 className="font-medium text-gray-800 mb-1">{event.title}</h4>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{event.date}</span>
                      <span>{event.attendees} attending</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniDashboard;