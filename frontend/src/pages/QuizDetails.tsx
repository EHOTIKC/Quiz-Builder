import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { quizApi } from '../services/api';
import type { Quiz } from '../services/api';

export default function QuizDetails() {
  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    quizApi
      .getQuizById(id)
      .then(setQuiz)
      .catch(() => setError('Quiz not found or an error occurred'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center p-10 text-xl text-gray-600">Loading details...</div>;
  if (error || !quiz) return <div className="text-center p-10 text-red-500 text-xl">{error || 'Quiz missing'}</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link to="/" className="text-blue-600 hover:underline text-sm font-medium mb-6 inline-block">
        ← Back to Dashboard
      </Link>

      <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{quiz.title}</h1>
        <p className="text-gray-500 text-sm">Total questions: {quiz.questions?.length || 0}</p>
      </div>

      <div className="space-y-6">
        {quiz.questions?.map((question, index) => (
          <div key={question.id || index} className="bg-white rounded-xl shadow-xs border border-gray-100 p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
                Type: {question.type}
              </span>
              <span className="text-sm font-medium text-gray-400">Question {index + 1}</span>
            </div>
            <p className="text-lg font-medium text-gray-800 mb-4">{question.text}</p>

            {question.type === 'boolean' && (
              <div className="flex gap-4">
                <button disabled className="bg-gray-50 border border-gray-200 text-gray-400 font-medium py-2 px-6 rounded-lg text-sm w-full">True</button>
                <button disabled className="bg-gray-50 border border-gray-200 text-gray-400 font-medium py-2 px-6 rounded-lg text-sm w-full">False</button>
              </div>
            )}

            {question.type === 'input' && (
              <input
                type="text"
                disabled
                placeholder="User text input response..."
                className="w-full border border-gray-200 rounded-lg p-2.5 bg-gray-50 text-gray-400 text-sm"
              />
            )}

            {question.type === 'checkbox' && (
              <div className="space-y-2">
                {question.options.map((option, oIdx) => (
                  <div key={oIdx} className="flex items-center gap-3 p-2.5 rounded-lg border border-gray-100 bg-gray-50/50">
                    <input type="checkbox" disabled className="rounded border-gray-300" />
                    <span className="text-gray-600 text-sm">{option}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}