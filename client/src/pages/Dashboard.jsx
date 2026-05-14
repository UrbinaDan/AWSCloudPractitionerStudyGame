import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Award, Clock, ChevronRight, Layers, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Accuracy', value: `${Math.round(user?.accuracy || 0)}%`, icon: <Target className="text-blue-500" />, color: 'bg-blue-50' },
    { label: 'Exp Points', value: user?.experience || 0, icon: <TrendingUp className="text-orange-500" />, color: 'bg-orange-50' },
    { label: 'Badges', value: user?.badges?.length || 0, icon: <Award className="text-purple-500" />, color: 'bg-purple-50' },
    { label: 'Questions', value: user?.questionsAnswered || 0, icon: <Clock className="text-green-500" />, color: 'bg-green-50' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-aws-dark">Welcome back, {user?.username}!</h2>
        <p className="text-gray-500 mt-2">Continue your journey to becoming an AWS Certified Cloud Practitioner.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card flex items-center gap-4"
          >
            <div className={`p-4 rounded-xl ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-aws-dark">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Layers size={20} className="text-aws-orange" />
              Recent Progress
            </h3>
            <div className="space-y-6">
              {[1, 2, 3].map((lvl) => (
                <div key={lvl} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${user?.level >= lvl ? 'bg-aws-dark text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {lvl}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-bold text-aws-dark">Level {lvl}: {
                        lvl === 1 ? 'Cloud Concepts' : 
                        lvl === 2 ? 'Core AWS Services' : 
                        'Security & IAM'
                      }</span>
                      <span className="text-xs text-gray-500 uppercase font-bold">{user?.level > lvl ? 'Completed' : user?.level === lvl ? 'In Progress' : 'Locked'}</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: user?.level > lvl ? '100%' : user?.level === lvl ? '40%' : '0%' }}
                        className={`h-full ${user?.level >= lvl ? 'bg-aws-orange' : 'bg-gray-300'}`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/levels" className="mt-8 flex items-center justify-center gap-2 text-aws-blue font-bold hover:gap-3 transition-all">
              View All Levels <ChevronRight size={18} />
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-aws-dark text-white overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2">Daily Challenge</h3>
              <p className="text-gray-400 text-sm mb-4">Complete today's challenge to earn 2x bonus points!</p>
              <button className="btn-primary w-full">Start Now</button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Zap size={120} />
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold mb-4">Latest Badges</h3>
            <div className="grid grid-cols-3 gap-4">
              {user?.badges?.length > 0 ? (
                user.badges.slice(0, 3).map((badge) => (
                  <div key={badge} className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                      <Award size={32} />
                    </div>
                    <span className="text-[10px] font-bold text-center uppercase tracking-tighter">{badge}</span>
                  </div>
                ))
              ) : (
                <div className="col-span-3 text-center py-4 text-gray-400 text-sm italic">
                  No badges earned yet. Complete your first quiz!
                </div>
              )}
            </div>
            <Link to="/badges" className="block text-center mt-6 text-sm font-bold text-aws-blue">View All Badges</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
