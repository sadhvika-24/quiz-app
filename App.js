import React, { useState } from 'react';
import StartPage from './components/StartPage';
import QuizPage from './components/QuizPage';
import ResultPage from './components/ResultPage';
import './App.css';

function App() {
  const [userEmail, setUserEmail] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [questions, setQuestions] = useState([]);

  if (!userEmail) {
    return <StartPage onStart={(email) => setUserEmail(email)} />;
  }

  if (showResult) {
    return <ResultPage questions={questions} answers={answers} userEmail={userEmail} />;
  }

  return (
    <QuizPage
      setShowResult={setShowResult}
      setAnswers={setAnswers}
      setQuestions={setQuestions}
    />
  );
}

export default App;
