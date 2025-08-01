import React from 'react';
import './ResultPage.css';

const ResultPage = ({ questions = [], answers = [], userEmail }) => {
  // Guard condition to prevent 'undefined.map' error
  if (!Array.isArray(questions) || !Array.isArray(answers) || questions.length === 0) {
    return <p>Loading results...</p>;
  }

  const score = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0),
    0
  );

  return (
    <div className="result-page">
      <h2>Quiz Report</h2>
      <p><strong>User Email:</strong> {userEmail}</p>
      <p><strong>Final Score:</strong> {score} / {questions.length}</p>
      <ul>
        {questions.map((q, i) => (
          <li key={i} className="result-item">
            <div dangerouslySetInnerHTML={{ __html: `<strong>Q${i + 1}:</strong> ${q.question}` }} />
            <p><strong>Your Answer:</strong> <span dangerouslySetInnerHTML={{ __html: answers[i] || '<em>Not answered</em>' }} /></p>
            <p><strong>Correct Answer:</strong> <span dangerouslySetInnerHTML={{ __html: q.correct }} /></p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ResultPage;
