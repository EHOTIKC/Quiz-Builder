import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { quizApi } from '../services/api';
import type { Question } from '../services/api';

type NewQuestion = Omit<Question, 'id'>;

export default function CreateQuiz() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState<NewQuestion[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isErrorLeaving, setIsErrorLeaving] = useState(false);


    const showError = (message: string) => {
    setErrorMessage(message);
    setIsErrorLeaving(false);
    
    setTimeout(() => {
        setIsErrorLeaving(true);
    }, 2800);

    setTimeout(() => {
        setErrorMessage('');
        setIsErrorLeaving(false);
    }, 3000);
    };

  const handleTitleChange = (text: string) => {
    if (text.length > 300) return;
    setTitle(text);
    if (errorMessage) setErrorMessage('');
  };

  const addQuestion = (type: 'boolean' | 'input' | 'checkbox') => {
    setQuestions([
      ...questions,
      {
        type,
        text: '',
        options: type === 'checkbox' ? ['Option 1', 'Option 2'] : [],
      },
    ]);
    if (errorMessage) setErrorMessage('');
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleQuestionTextChange = (index: number, text: string) => {
    if (text.length > 500) return;
    const updated = [...questions];
    updated[index].text = text;
    setQuestions(updated);
    if (errorMessage) setErrorMessage('');
  };

  const handleOptionChange = (qIndex: number, oIndex: number, value: string) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
    if (errorMessage) setErrorMessage('');
  };

  const addOption = (qIndex: number) => {
    const updated = [...questions];
    updated[qIndex].options.push(`Option ${updated[qIndex].options.length + 1}`);
    setQuestions(updated);
  };

  const removeOption = (qIndex: number, oIndex: number) => {
    const updated = [...questions];
    updated[qIndex].options = updated[qIndex].options.filter((_, i) => i !== oIndex);
    setQuestions(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return showError('Please enter a quiz title');
    if (questions.length === 0) return showError('Please add at least one question');

    for (const q of questions) {
      if (!q.text.trim()) return showError('Please fill in all question fields');
      if (q.type === 'checkbox' && q.options.some((o) => !o.trim())) {
        return showError('Please fill in all checkbox option fields');
      }
    }

    try {
      await quizApi.createQuiz({ title, questions });
      navigate('/quizzes');
    } catch (err) {
      showError('Failed to create quiz due to a server error');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link to="/quizzes" className="text-blue-600 hover:underline text-sm font-medium mb-6 inline-block">
        ← Cancel and Back
      </Link>

      <h1 className="text-3xl font-bold text-gray-800 mb-4">Create New Quiz</h1>

      <div className="h-14 mb-4 overflow-hidden relative">
        {errorMessage && (
        <div className={`w-full bg-red-50 border border-red-200 text-red-600 text-sm font-medium py-3 px-5 rounded-xl shadow-xs flex items-center ${
            isErrorLeaving ? 'animate-fade-out' : 'animate-fade-in'
        }`}>
            <span>{errorMessage}</span>
        </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-semibold text-gray-700">Quiz Title</label>
            <span className="text-xs text-gray-400 font-medium">
              {title.length} / 300
            </span>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Enter quiz title..."
            maxLength={300}
            className="w-full border border-gray-200 rounded-lg p-3 text-base focus:outline-hidden focus:border-blue-500"
          />
        </div>

        <div className="space-y-6">
          {questions.map((question, qIndex) => (
            <div key={qIndex} className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 relative">
              <button
                type="button"
                onClick={() => removeQuestion(qIndex)}
                className="absolute top-6 right-6 text-gray-400 hover:text-red-500 text-sm font-medium cursor-pointer"
              >
                Remove
              </button>

              <div className="mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-600">
                  {question.type} question
                </span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-gray-600">Question Text</label>
                  <span className="text-xs text-gray-400 font-medium">
                    {question.text.length} / 500
                  </span>
                </div>
                <textarea
                  value={question.text}
                  onChange={(e) => handleQuestionTextChange(qIndex, e.target.value)}
                  placeholder="Enter your question here..."
                  rows={3}
                  maxLength={500}
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-hidden focus:border-blue-500 resize-none"
                />
              </div>

              {question.type === 'checkbox' && (
                <div className="space-y-3 pl-4 border-l-2 border-gray-100 mt-4">
                  <label className="block text-sm font-medium text-gray-600">Answer Options</label>
                  {question.options.map((option, oIndex) => (
                    <div key={oIndex} className="flex items-center gap-2">
                      <input type="checkbox" disabled className="rounded border-gray-300" />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                        className="border border-gray-200 rounded-md p-1.5 text-sm w-full focus:outline-hidden focus:border-blue-500"
                      />
                      {question.options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeOption(qIndex, oIndex)}
                          className="text-gray-400 hover:text-red-500 p-1 cursor-pointer"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addOption(qIndex)}
                    className="text-xs font-medium text-blue-600 hover:text-blue-800 mt-1 cursor-pointer"
                  >
                    + Add Option
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-gray-100/60 rounded-xl p-4 flex flex-wrap gap-3 justify-center border border-dashed border-gray-200">
          <button
            type="button"
            onClick={() => addQuestion('boolean')}
            className="bg-white border border-gray-200 hover:border-blue-500 text-gray-700 font-medium py-2 px-4 rounded-lg text-sm transition-colors cursor-pointer"
          >
            + Yes/No Question
          </button>
          <button
            type="button"
            onClick={() => addQuestion('input')}
            className="bg-white border border-gray-200 hover:border-blue-500 text-gray-700 font-medium py-2 px-4 rounded-lg text-sm transition-colors cursor-pointer"
          >
            + Text Input Question
          </button>
          <button
            type="button"
            onClick={() => addQuestion('checkbox')}
            className="bg-white border border-gray-200 hover:border-blue-500 text-gray-700 font-medium py-2 px-4 rounded-lg text-sm transition-colors cursor-pointer"
          >
            + Multiple Choice
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          Save and Publish Quiz
        </button>
      </form>
    </div>
  );
}