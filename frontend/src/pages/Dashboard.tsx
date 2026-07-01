import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { quizApi } from '../services/api';
import type { Quiz } from '../services/api';

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [toastMessage, setToastMessage] = useState('');
  const [isToastLeaving, setIsToastLeaving] = useState(false);
  
  const [quizToDelete, setQuizToDelete] = useState<{ id: string; title: string } | null>(null);

    const showToast = (message: string) => {
    setToastMessage(message);
    setIsToastLeaving(false);
    
    setTimeout(() => {
        setIsToastLeaving(true);
    }, 2800);

    setTimeout(() => {
        setToastMessage('');
        setIsToastLeaving(false);
    }, 3000);
    };

  const loadQuizzes = async () => {
    try {
      const data = await quizApi.getAllQuizzes();
      setQuizzes(data);
    } catch (err) {
      setError('Failed to load quizzes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const openDeleteModal = (id: string, title: string) => {
    setQuizToDelete({ id, title });
  };

  const closeDeleteModal = () => {
    setQuizToDelete(null);
  };

  const confirmDelete = async () => {
    if (!quizToDelete) return;
    
    try {
      await quizApi.deleteQuiz(quizToDelete.id);
      setQuizzes(quizzes.filter((q) => q.id !== quizToDelete.id));
      showToast(`Quiz "${quizToDelete.title}" successfully deleted`);
    } catch (err) {
      showToast(`Error deleting quiz "${quizToDelete.title}"`);
    } finally {
      closeDeleteModal();
    }
  };

  if (loading) return <div className="text-center p-10 text-xl text-gray-600">Loading...</div>;
  if (error) return <div className="text-center p-10 text-red-500 text-xl">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 relative">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold text-gray-800">Quiz Builder Dashboard</h1>
        <Link
          to="/create"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-5 rounded-lg shadow-sm transition-colors"
        >
          + Create Quiz
        </Link>
      </div>

        <div className="h-14 mb-4 overflow-hidden relative">
            {toastMessage && (
            <div className={`w-full bg-slate-900 text-white text-sm font-medium py-3 px-5 rounded-xl shadow-md flex items-center ${
                isToastLeaving ? 'animate-fade-out' : 'animate-fade-in'
            }`}>
                <span>{toastMessage}</span>
            </div>
            )}
        </div>

      {quizzes.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-xl shadow-xs border border-gray-100">
          <p className="text-gray-500 text-lg mb-4">You don't have any quizzes yet.</p>
          <Link to="/create" className="text-blue-600 hover:underline font-medium">
            Create your first quiz now!
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 truncate">{quiz.title}</h3>
                <p className="text-gray-500 text-sm mb-4">
                  Questions: <span className="font-medium text-gray-700">{quiz.questionsCount}</span>
                </p>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                <Link
                  to={`/quiz/${quiz.id}`}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  View Details →
                </Link>
                <button
                  onClick={() => openDeleteModal(quiz.id, quiz.title)}
                  className="text-red-500 hover:text-red-700 font-medium text-sm cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {quizToDelete && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Quiz</h3>
            <p className="text-gray-500 text-sm mb-6">
              Are you sure you want to delete <span className="font-semibold text-gray-800">"{quizToDelete.title}"</span>? This action cannot be undone and will delete all questions within this quiz.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={closeDeleteModal}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg text-sm transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition-colors cursor-pointer"
              >
                Yes, Delete Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}