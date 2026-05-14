import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Trophy, Medal, User } from 'lucide-react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const res = await axios.get('/api/user/leaderboard');
        setLeaders(res.data);
      } catch (err) {
        console.error('Error fetching leaderboard', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaders();
  }, []);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold text-aws-dark">Global Leaderboard</h2>
        <p className="text-gray-500 mt-2">See how you rank against other cloud learners.</p>
      </div>

      <div className="card overflow-hidden p-0">
        <table className="w-full text-left">
          <thead className="bg-aws-dark text-white text-sm uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Rank</th>
              <th className="px-6 py-4">Warrior</th>
              <th className="px-6 py-4">Level</th>
              <th className="px-6 py-4">Score</th>
              <th className="px-6 py-4">Accuracy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leaders.map((leader, index) => (
              <motion.tr 
                key={leader._id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={index < 3 ? 'bg-orange-50/30' : ''}
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    {index === 0 ? <Trophy className="text-yellow-500" size={18} /> : 
                     index === 1 ? <Medal className="text-gray-400" size={18} /> :
                     index === 2 ? <Medal className="text-orange-400" size={18} /> :
                     <span className="text-gray-400 font-bold ml-1">{index + 1}</span>}
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-aws-blue rounded-full flex items-center justify-center text-white text-xs font-bold">
                      <User size={14} />
                    </div>
                    <span className="font-bold text-aws-dark">{leader.username}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-2 py-1 bg-aws-dark text-white text-[10px] font-black rounded uppercase">Lvl {leader.level}</span>
                </td>
                <td className="px-6 py-5 font-black text-aws-dark">{leader.score.toLocaleString()}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: `${leader.accuracy}%` }}></div>
                    </div>
                    <span className="text-xs font-bold text-gray-500">{Math.round(leader.accuracy)}%</span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        {loading && <div className="p-8 text-center text-gray-500 italic">Loading leaders...</div>}
        {!loading && leaders.length === 0 && <div className="p-8 text-center text-gray-500 italic">No rankings available yet.</div>}
      </div>
    </div>
  );
};

export default Leaderboard;
