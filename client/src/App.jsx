import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Levels from './pages/Levels';
import Quiz from './pages/Quiz';
import Auth from './pages/Auth';
import Leaderboard from './pages/Leaderboard';
import { motion, AnimatePresence } from 'framer-motion';

const ProtectedLayout = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-aws-light flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-aws-orange border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="min-h-screen bg-aws-light flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <Navbar />
        <main className="flex-1 p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        
        <Route path="/" element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
        <Route path="/levels" element={<ProtectedLayout><Levels /></ProtectedLayout>} />
        <Route path="/quiz" element={<ProtectedLayout><Quiz /></ProtectedLayout>} />
        <Route path="/leaderboard" element={<ProtectedLayout><Leaderboard /></ProtectedLayout>} />
        
        {/* Placeholder routes */}
        <Route path="/review" element={<ProtectedLayout><div className="card text-center py-20"><h2 className="text-2xl font-bold mb-2">Review Mode</h2><p className="text-gray-500">Feature coming soon! Track your incorrect answers here.</p></div></ProtectedLayout>} />
        <Route path="/badges" element={<ProtectedLayout><div className="card text-center py-20"><h2 className="text-2xl font-bold mb-2">My Badges</h2><p className="text-gray-500">Collect achievements and showcase your expertise.</p></div></ProtectedLayout>} />
        <Route path="/settings" element={<ProtectedLayout><div className="card text-center py-20"><h2 className="text-2xl font-bold mb-2">Account Settings</h2><p className="text-gray-500">Manage your profile and preferences.</p></div></ProtectedLayout>} />
        <Route path="/help" element={<ProtectedLayout><div className="card text-center py-20"><h2 className="text-2xl font-bold mb-2">Help Center</h2><p className="text-gray-500">Frequently Asked Questions and AWS Study Guide.</p></div></ProtectedLayout>} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;
