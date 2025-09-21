import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashScreen from './components/SplashScreen';
import CollegeSelection from './components/CollegeSelection';
import StudentLogin from './components/auth/StudentLogin';
import AlumniLogin from './components/auth/AlumniLogin';
import AdminLogin from './components/auth/AdminLogin';
import StudentDashboard from './components/dashboards/StudentDashboard';
import AlumniDashboard from './components/dashboards/AlumniDashboard';
import AdminDashboard from './components/dashboards/AdminDashboard';
import EventsPage from './components/pages/EventsPage';
import CourseModulesPage from './components/pages/CourseModulesPage';
import InternshipsPage from './components/pages/InternshipsPage';
import ChatPage from './components/pages/ChatPage';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/college-selection" element={<CollegeSelection />} />
            <Route path="/login/student" element={<StudentLogin />} />
            <Route path="/login/alumni" element={<AlumniLogin />} />
            <Route path="/login/admin" element={<AdminLogin />} />
            <Route path="/dashboard/student" element={<StudentDashboard />} />
            <Route path="/dashboard/alumni" element={<AlumniDashboard />} />
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/courses" element={<CourseModulesPage />} />
            <Route path="/internships" element={<InternshipsPage />} />
            <Route path="/chat" element={<ChatPage />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;