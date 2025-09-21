import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Users, 
  BookOpen, 
  MessageSquare, 
  TrendingUp,
  Clock,
  MapPin,
  Heart,
  Share2,
  Briefcase
} from 'lucide-react';
import Navbar from '../shared/Navbar';
import { useAuth } from '../../contexts/AuthContext';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  organizerRole: 'alumni' | 'admin';
  attendees: number;
  image: string;
  isLiked: boolean;
}

const events: Event[] = [
  {
    id: '1',
    title: 'Tech Career Guidance Session',
    description: 'Join our alumni working at Google, Microsoft, and Amazon for insights into breaking into tech careers. Learn about interview preparation, skill development, and industry trends.',
    date: '2025-01-20',
    time: '6:00 PM',
    location: 'Virtual Event',
    organizer: 'Sarah Johnson',
    organizerRole: 'alumni',
    attendees: 145,
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
    isLiked: false
  },
  {
    id: '2',
    title: 'Annual Alumni Reunion 2025',
    description: 'Reconnect with classmates, celebrate achievements, and network with alumni from different batches. Food, music, and memories await!',
    date: '2025-02-15',
    time: '4:00 PM',
    location: 'Main Campus Auditorium',
    organizer: 'College Administration',
    organizerRole: 'admin',
    attendees: 320,
    image: 'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=800',
    isLiked: true
  },
  {
    id: '3',
    title: 'Startup Pitch Workshop',
    description: 'Learn how to pitch your startup ideas effectively. Alumni entrepreneurs will share their experiences and provide feedback on your pitches.',
    date: '2025-01-25',
    time: '2:00 PM',
    location: 'Innovation Hub',
    organizer: 'Alex Chen',
    organizerRole: 'alumni',
    attendees: 89,
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    isLiked: false
  }
];

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [likedEvents, setLikedEvents] = useState<Set<string>>(
    new Set(events.filter(e => e.isLiked).map(e => e.id))
  );

  const toggleLike = (eventId: string) => {
    setLikedEvents(prev => {
      const newSet = new Set(prev);
      if (newSet.has(eventId)) {
        newSet.delete(eventId);
      } else {
        newSet.add(eventId);
      }
      return newSet;
    });
  };

  const stats = [
    { label: 'Events Attended', value: '12', icon: Calendar, color: 'blue' },
    { label: 'Alumni Connections', value: '28', icon: Users, color: 'green' },
    { label: 'Courses Completed', value: '5', icon: BookOpen, color: 'purple' },
    { label: 'Messages', value: '143', icon: MessageSquare, color: 'orange' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {user?.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Welcome back, {user?.name}!</h1>
                <p className="text-gray-600">{user?.collegeName}</p>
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
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Events Feed */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Recent Events</h2>
              <span className="text-sm text-gray-500">Latest activities from your college</span>
            </div>

            <div className="space-y-6">
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Event Image */}
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6">
                    {/* Event Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-1">{event.title}</h3>
                        <p className="text-sm text-gray-500">
                          By {event.organizer} • {event.organizerRole === 'alumni' ? 'Alumni' : 'Administration'}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.organizerRole === 'alumni' 
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {event.organizerRole === 'alumni' ? 'Alumni Post' : 'Official'}
                      </span>
                    </div>

                    {/* Event Description */}
                    <p className="text-gray-600 mb-4">{event.description}</p>

                    {/* Event Details */}
                    <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {event.attendees} attending
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-4">
                        <motion.button
                          onClick={() => toggleLike(event.id)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                            likedEvents.has(event.id)
                              ? 'text-red-600 bg-red-50'
                              : 'text-gray-600 hover:bg-gray-100'
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Heart className={`w-4 h-4 ${likedEvents.has(event.id) ? 'fill-current' : ''}`} />
                          <span className="text-sm font-medium">Like</span>
                        </motion.button>

                        <motion.button
                          className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Share2 className="w-4 h-4" />
                          <span className="text-sm font-medium">Share</span>
                        </motion.button>
                      </div>

                      <motion.button
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        RSVP
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {[
                  { label: 'Browse Internships', icon: Briefcase, color: 'blue' },
                  { label: 'Join Study Group', icon: Users, color: 'green' },
                  { label: 'Message Alumni', icon: MessageSquare, color: 'purple' },
                  { label: 'View Courses', icon: BookOpen, color: 'orange' }
                ].map((action, index) => (
                  <motion.button
                    key={action.label}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 hover:shadow-md transition-all ${
                      action.color === 'blue' ? 'border-blue-200 hover:border-blue-300 hover:bg-blue-50' :
                      action.color === 'green' ? 'border-green-200 hover:border-green-300 hover:bg-green-50' :
                      action.color === 'purple' ? 'border-purple-200 hover:border-purple-300 hover:bg-purple-50' :
                      'border-orange-200 hover:border-orange-300 hover:bg-orange-50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <action.icon className={`w-5 h-5 ${
                      action.color === 'blue' ? 'text-blue-600' :
                      action.color === 'green' ? 'text-green-600' :
                      action.color === 'purple' ? 'text-purple-600' :
                      'text-orange-600'
                    }`} />
                    <span className="font-medium text-gray-700">{action.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Trending Topics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
            >
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <h3 className="text-lg font-semibold text-gray-800">Trending</h3>
              </div>
              <div className="space-y-3">
                {[
                  '#CareerGuidance',
                  '#TechTalks',
                  '#AlumniMeetup',
                  '#StartupStories',
                  '#InternshipTips'
                ].map((topic, index) => (
                  <motion.div
                    key={topic}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-blue-600 font-medium">{topic}</span>
                    <span className="text-xs text-gray-400">{Math.floor(Math.random() * 50) + 10}k</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;