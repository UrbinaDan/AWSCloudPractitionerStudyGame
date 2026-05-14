import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Timer, AlertCircle, CheckCircle2, XCircle, Info, Award } from 'lucide-react';

const Quiz = () => {
  const [searchParams] = useSearchParams();
  const level = searchParams.get('level') || 1;
  const { updateProgress } = useAuth();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [loading, setLoading] = useState(true);
  const [quizFinished, setQuizFinished] = useState(false);

  const fetchQuestions = useCallback(async () => {
    try {
      const res = await axios.get(`/api/questions/level/${level}`);
      setQuestions(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching questions', err);
      setLoading(false);
    }
  }, [level]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  useEffect(() => {
    if (loading || quizFinished || showFeedback) return;
    
    if (timeLeft <= 0) {
      handleNext();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading, quizFinished, showFeedback]);

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    const question = questions[currentIndex];
    const correct = selectedOption === question.correctAnswer;
    
    setIsCorrect(correct);
    setShowFeedback(true);
    
    if (correct) {
      const points = Math.round(question.points * (timeLeft / 30));
      setScore(prev => prev + points);
      setCorrectCount(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
      setTimeLeft(30);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    setQuizFinished(true);
    const accuracy = (correctCount / questions.length) * 100;
    
    try {
      await updateProgress({
        score,
        level: parseInt(level),
        correct: correctCount,
        total: questions.length,
        category: questions[0]?.category || 'General'
      });
    } catch (err) {
      console.error('Error saving progress', err);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-full">Loading questions...</div>;
  if (questions.length === 0) return <div className="flex flex-center justify-center h-full">No questions found for this level.</div>;

  if (quizFinished) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto card text-center space-y-8 py-12"
      >
        <div className="w-24 h-24 bg-aws-orange rounded-full flex items-center justify-center mx-auto text-white">
          <Award size={48} />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-aws-dark">Quiz Completed!</h2>
          <p className="text-gray-500 mt-2">Level {level}: {questions[0]?.category}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Score</p>
            <p className="text-3xl font-black text-aws-dark">{score}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Accuracy</p>
            <p className="text-3xl font-black text-aws-dark">{Math.round((correctCount / questions.length) * 100)}%</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={() => navigate('/levels')} className="flex-1 btn-secondary">Back to Levels</button>
          <button onClick={() => navigate('/')} className="flex-1 btn-primary">Dashboard</button>
        </div>
      </motion.div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <span className="bg-aws-dark text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Level {level}</span>
          <span className="text-sm font-bold text-gray-400">Question {currentIndex + 1} of {questions.length}</span>
        </div>
        <div className="flex items-center gap-2 text-aws-orange font-bold">
          <Timer size={18} />
          <span className={`${timeLeft < 10 ? 'text-red-500 animate-pulse' : ''}`}>{timeLeft}s</span>
        </div>
      </div>

      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          className="h-full bg-aws-orange"
        />
      </div>

      <motion.div 
        key={currentIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="card"
      >
        <h3 className="text-xl font-bold text-aws-dark mb-8 leading-relaxed">
          {currentQuestion.text}
        </h3>

        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              disabled={showFeedback}
              onClick={() => setSelectedOption(option)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
                selectedOption === option 
                  ? 'border-aws-blue bg-blue-50 text-aws-blue font-bold shadow-sm' 
                  : 'border-gray-100 hover:border-gray-300'
              } ${
                showFeedback && option === currentQuestion.correctAnswer 
                  ? 'border-green-500 bg-green-50 text-green-700 font-bold' 
                  : showFeedback && selectedOption === option && !isCorrect 
                  ? 'border-red-500 bg-red-50 text-red-700 font-bold'
                  : ''
              }`}
            >
              <span>{option}</span>
              {showFeedback && option === currentQuestion.correctAnswer && <CheckCircle2 size={20} className="text-green-500" />}
              {showFeedback && selectedOption === option && !isCorrect && option !== currentQuestion.correctAnswer && <XCircle size={20} className="text-red-500" />}
            </button>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-400">
            <Info size={16} />
            <span className="text-xs">Select the most accurate answer.</span>
          </div>
          
          {!showFeedback ? (
            <button 
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className={`px-8 py-3 rounded-xl font-bold transition-all ${
                selectedOption === null ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-aws-orange text-white hover:shadow-lg'
              }`}
            >
              Submit Answer
            </button>
          ) : (
            <button 
              onClick={handleNext}
              className="px-8 py-3 bg-aws-dark text-white rounded-xl font-bold flex items-center gap-2 hover:bg-aws-orange transition-all"
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`card border-l-4 ${isCorrect ? 'border-l-green-500' : 'border-l-red-500'}`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-2 rounded-lg ${isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {isCorrect ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
              </div>
              <div>
                <h4 className={`font-bold mb-1 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                  {isCorrect ? 'Excellent Work!' : 'Not Quite Right'}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  <span className="font-bold text-aws-dark">Explanation: </span>
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Quiz;
