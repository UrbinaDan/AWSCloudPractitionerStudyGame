import axios from 'axios';
import { mockQuestions } from './questions';

if (import.meta.env.VITE_DEMO_MODE === 'true') {
  console.log('🚀 DEMO MODE ACTIVE: Intercepting API calls...');

  const originalGet = axios.get;
  const originalPost = axios.post;

  const getDemoUser = () => {
    const stored = localStorage.getItem('demo_user');
    if (stored) return JSON.parse(stored);
    
    // Default demo user
    const newUser = {
      _id: 'demo123',
      username: 'DemoWarrior',
      email: 'demo@example.com',
      level: 1,
      score: 0,
      accuracy: 0,
      experience: 0,
      badges: [],
      questionsAnswered: 0,
      isAdmin: false
    };
    localStorage.setItem('demo_user', JSON.stringify(newUser));
    return newUser;
  };

  const saveDemoUser = (user) => {
    localStorage.setItem('demo_user', JSON.stringify(user));
  };

  const mockLeaderboard = [
    { _id: '1', username: 'CloudMaster', level: 5, score: 8500, accuracy: 96 },
    { _id: '2', username: 'AwsGuru', level: 4, score: 6200, accuracy: 92 },
    { _id: '3', username: 'ServerlessNinja', level: 3, score: 4100, accuracy: 88 },
  ];

  axios.get = async (url, config) => {
    if (url === '/api/user/profile') {
      return { data: getDemoUser() };
    }
    if (url.startsWith('/api/questions/level/')) {
      const level = parseInt(url.split('/').pop());
      const levelQuestions = mockQuestions.filter(q => q.level === level);
      return { data: levelQuestions };
    }
    if (url === '/api/user/leaderboard') {
      const user = getDemoUser();
      const combined = [...mockLeaderboard, user].sort((a, b) => b.score - a.score);
      return { data: combined };
    }
    return originalGet(url, config);
  };
  
  axios.post = async (url, data, config) => {
    if (url === '/api/auth/login' || url === '/api/auth/register') {
      let user = getDemoUser();
      if (data && data.username) {
        user = { ...user, username: data.username };
        saveDemoUser(user);
      }
      return { data: { token: 'demo-token-123', user } };
    }
    if (url === '/api/user/progress') {
      const { score, level, correct, total, category } = data;
      const user = getDemoUser();
      
      const newScore = user.score + score;
      const newQuestionsAnswered = user.questionsAnswered + total;
      
      // Rough accuracy calculation
      const currentCorrect = (user.accuracy / 100) * user.questionsAnswered;
      const newAccuracy = ((currentCorrect + correct) / newQuestionsAnswered) * 100;
      
      // Calculate experience (10 exp per point)
      const newExperience = user.experience + (score * 10);
      
      // Update level if score is decent
      let newLevel = user.level;
      if ((correct / total) >= 0.7 && level === user.level && level < 5) {
        newLevel = level + 1;
      }
      
      // Add badges
      let badges = [...user.badges];
      const newBadge = `Level ${level} Master`;
      if ((correct / total) >= 0.7 && !badges.includes(newBadge)) {
        badges.push(newBadge);
      }

      const updatedUser = {
        ...user,
        score: newScore,
        accuracy: newAccuracy,
        experience: newExperience,
        level: newLevel,
        questionsAnswered: newQuestionsAnswered,
        badges
      };
      
      saveDemoUser(updatedUser);
      return { data: updatedUser };
    }
    return originalPost(url, data, config);
  };
}
