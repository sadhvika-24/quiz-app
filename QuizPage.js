import React, { useEffect, useState } from 'react';
import QuestionCard from './QuestionCard';
import NavigationPanel from './NavigationPanel';

const QuizPage = ({ setShowResult, setAnswers, setQuestions }) => {
  const [quizData, setQuizData] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visited, setVisited] = useState([]);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes

  useEffect(() => {
    fetch('https://opentdb.com/api.php?amount=15')
      .then(res => res.json())
      .then(data => {
        const formatted = data.results.map((q, i) => ({
          id: i,
          question: q.question,
          correct: q.correct_answer,
          answers: shuffle([...q.incorrect_answers, q.correct_answer])
        }));
        setQuizData(formatted);
        setQuestions(formatted);
        setUserAnswers(new Array(formatted.length).fill(null));
        setVisited(new Array(formatted.length).fill(false));
      });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          finishQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

  const handleAnswer = (answer) => {
    const updated = [...userAnswers];
    updated[currentIndex] = answer;
    setUserAnswers(updated);
    const updatedVisited = [...visited];
    updatedVisited[currentIndex] = true;
    setVisited(updatedVisited);
  };

  const handleNext = () => {
    if (currentIndex < quizData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const finishQuiz = () => {
    setAnswers(userAnswers);
    setQuestions(quizData);
    setShowResult(true);
  };

  const handleNavigation = (index) => {
    const updatedVisited = [...visited];
    updatedVisited[index] = true;
    setVisited(updatedVisited);
    setCurrentIndex(index);
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const allAnswered = userAnswers.every(ans => ans !== null);

  if (quizData.length === 0) return <p>Loading questions...</p>;

  return (
    <div className="quiz-page">
      <div className="header">
        <h3>Time Left: {formatTime(timeLeft)}</h3>
        <button onClick={finishQuiz} disabled={!allAnswered}>Submit Quiz</button>
      </div>
      <div className="content">
        <NavigationPanel
          total={quizData.length}
          current={currentIndex}
          visited={visited}
          answered={userAnswers.map(ans => ans !== null)}
          onNavigate={handleNavigation}
        />
        <QuestionCard
          data={quizData[currentIndex]}
          index={currentIndex}
          selected={userAnswers[currentIndex]}
          onAnswer={handleAnswer}
        />
        <div style={{ marginTop: '20px' }}>
          <button onClick={handleNext}>Save & Next</button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
