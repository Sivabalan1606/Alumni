import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, GraduationCap, ArrowRight, MapPin } from 'lucide-react';

interface College {
  id: string;
  name: string;
  code: string;
  location: string;
  logo: string;
  studentsCount: number;
  alumniCount: number;
}

const colleges: College[] = [
  {
    id: '1',
    name: 'Indian Institute of Technology Delhi',
    code: 'IITD',
    location: 'New Delhi, India',
    logo: '🏛️',
    studentsCount: 8500,
    alumniCount: 12000
  },
  {
    id: '2',
    name: 'Delhi University',
    code: 'DU',
    location: 'Delhi, India',
    logo: '🎓',
    studentsCount: 15000,
    alumniCount: 25000
  },
  {
    id: '3',
    name: 'Jawaharlal Nehru University',
    code: 'JNU',
    location: 'New Delhi, India',
    logo: '📚',
    studentsCount: 7200,
    alumniCount: 18000
  },
  {
    id: '4',
    name: 'Jamia Millia Islamia',
    code: 'JMI',
    location: 'New Delhi, India',
    logo: '🏫',
    studentsCount: 6800,
    alumniCount: 15000
  }
];

const CollegeSelection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const navigate = useNavigate();

  const filteredColleges = colleges.filter(college =>
    college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    college.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleProceed = (role: 'student' | 'alumni' | 'admin') => {
    if (selectedCollege) {
      localStorage.setItem('selectedCollege', JSON.stringify(selectedCollege));
      navigate(`/login/${role}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <GraduationCap className="w-12 h-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">EDUBOND</h1>
          </div>
          <p className="text-xl text-gray-600">Select Your College to Continue</p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search colleges by name or code..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-300 text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* College Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {filteredColleges.map((college) => (
            <motion.div
              key={college.id}
              className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                selectedCollege?.id === college.id
                  ? 'border-blue-500 bg-blue-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
              }`}
              onClick={() => setSelectedCollege(college)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{college.logo}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800 mb-1">
                    {college.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-2">{college.code}</p>
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    {college.location}
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span className="text-green-600">
                      👥 {college.studentsCount.toLocaleString()} Students
                    </span>
                    <span className="text-purple-600">
                      🎓 {college.alumniCount.toLocaleString()} Alumni
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Role Selection */}
        {selectedCollege && (
          <motion.div
            className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              Continue as
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  role: 'student' as const,
                  title: 'Student',
                  description: 'Access courses, events, and connect with alumni',
                  icon: '👨‍🎓',
                  color: 'blue'
                },
                {
                  role: 'alumni' as const,
                  title: 'Alumni',
                  description: 'Mentor students, post opportunities, and events',
                  icon: '🎓',
                  color: 'green'
                },
                {
                  role: 'admin' as const,
                  title: 'College Admin',
                  description: 'Manage college activities and user accounts',
                  icon: '👩‍💼',
                  color: 'purple'
                }
              ].map(({ role, title, description, icon, color }) => (
                <motion.button
                  key={role}
                  onClick={() => handleProceed(role)}
                  className={`p-6 rounded-xl border-2 text-left hover:shadow-lg transition-all duration-300 group ${
                    color === 'blue' ? 'border-blue-200 hover:border-blue-400 hover:bg-blue-50' :
                    color === 'green' ? 'border-green-200 hover:border-green-400 hover:bg-green-50' :
                    'border-purple-200 hover:border-purple-400 hover:bg-purple-50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-3xl mb-3">{icon}</div>
                  <h3 className={`font-semibold text-lg mb-2 ${
                    color === 'blue' ? 'text-blue-700' :
                    color === 'green' ? 'text-green-700' :
                    'text-purple-700'
                  }`}>
                    {title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{description}</p>
                  <div className="flex items-center gap-2 text-gray-500 group-hover:text-gray-700">
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default CollegeSelection;