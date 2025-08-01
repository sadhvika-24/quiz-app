import React from 'react';
import './QuestionCard.css';

const QuestionCard = ({ data, index, selected, onAnswer }) => {
  return (
    <div className="question-card">
      <h4>Q{index + 1}. <span dangerouslySetInnerHTML={{ __html: data.question }} /></h4>
      <div className="options">
        {data.answers.map((ans, i) => (
          <button
            key={i}
            className={`option-btn ${selected === ans ? 'selected' : ''}`}
            onClick={() => onAnswer(ans)}
            dangerouslySetInnerHTML={{ __html: ans }}
          />
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;