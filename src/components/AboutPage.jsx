import React from 'react';
import { Link } from 'react-router-dom';

function AboutPage() {
  return (
    <div style={{ padding: '30px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <h1>About This Quiz</h1>
      <p>
        This quiz tests your knowledge of basic facts and math.
        Answer each question, then press <strong>Done</strong> to see your score.
      </p>
      <p>
        The scoring logic lives in a separate controller, which is unit-tested
        independently of the UI.
      </p>
      <Link to="/">Back to the Quiz</Link>
    </div>
  );
}

export default AboutPage;
