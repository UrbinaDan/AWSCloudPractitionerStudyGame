import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Lock, Play, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Levels = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const levels = [
    { id: 1, title: 'Cloud Concepts', desc: 'Basics of cloud computing and AWS Global Infrastructure.', icon: '☁️' },
    { id: 2, title: 'Core AWS Services', desc: 'EC2, S3, Lambda, and other foundational services.', icon: '🚀' },
    { id: 3, title: 'Security & IAM', desc: 'Shared Responsibility Model, IAM, and security tools.', icon: '🛡️' },
    { id: 4, title: 'Networking', desc: 'VPC, Route 53, Direct Connect, and Load Balancing.', icon: '🌐' },
    { id: 5, title: 'Storage & Databases', desc: 'RDS, DynamoDB, Redshift, and EFS.', icon: '💾' },
  ];

  const handleStart = (levelId) => {
    navigate(`/quiz?level=${levelId}`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-aws-dark">Learning Path</h2>
        <p className="text-gray-500 mt-2">Unlock new levels by scoring at least 70% in the previous one.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {levels.map((lvl, index) => {
          const isLocked = lvl.id > (user?.level || 1);
          const isCompleted = (user?.level || 1) > lvl.id;
          
          return (
            <motion.div
              key={lvl.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`card relative overflow-hidden group ${isLocked ? 'opacity-75 grayscale' : ''}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="text-4xl">{lvl.icon}</div>
                {isCompleted ? (
                  <CheckCircle2 className="text-green-500" size={24} />
                ) : isLocked ? (
                  <Lock className="text-gray-400" size={24} />
                ) : null}
              </div>
              
              <h3 className="text-xl font-bold text-aws-dark mb-2">Level {lvl.id}: {lvl.title}</h3>
              <p className="text-gray-500 text-sm mb-6">{lvl.desc}</p>
              
              <button
                disabled={isLocked}
                onClick={() => handleStart(lvl.id)}
                className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                  isLocked 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-aws-dark text-white hover:bg-aws-orange group-hover:scale-[1.02]'
                }`}
              >
                {isLocked ? 'Locked' : isCompleted ? 'Replay Quiz' : (
                  <>
                    <Play size={18} fill="currentColor" />
                    Start Quiz
                  </>
                )}
              </button>

              {isLocked && (
                <div className="absolute inset-0 bg-white bg-opacity-10 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
                  <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 flex items-center gap-2">
                    <Lock size={14} className="text-aws-orange" />
                    <span className="text-xs font-bold text-aws-dark uppercase">Reach Level {lvl.id} to Unlock</span>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Levels;
