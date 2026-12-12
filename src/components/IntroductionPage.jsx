import React from 'react';
import { Link } from 'react-router-dom';

function IntroductionPage() {
  return (
    <div style={{ padding: '30px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <h1>Introduction to Quiz</h1>
      <p>
        This quiz is very simple and easy.
        Answer each question to the best of your ability, and then press <strong>Done</strong> to see your score.
      </p>
      <p>
        The scoring logic lives in a separate controller, which is unit-tested
        independently of the UI.
      </p>
      <Link to="/quiz">Back to the Quiz</Link>
    </div>
  );
}

export default IntroductionPage;
