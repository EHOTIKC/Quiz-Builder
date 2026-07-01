import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import QuizDetails from './pages/QuizDetails';
import CreateQuiz from './pages/CreateQuiz';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link to="/quizzes" className="text-2xl font-black tracking-tight text-blue-600 hover:text-blue-700 transition-colors">
              QuizCraft
            </Link>
            <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full border border-slate-200">
              SQLite Engine
            </span>
          </div>
        </header>

        <main className="py-10 px-4">
          <Routes>
            <Route path="/" element={<Navigate to="/quizzes" replace />} />
            
            <Route path="/quizzes" element={<Dashboard />} />
            <Route path="/quiz/:id" element={<QuizDetails />} />
            <Route path="/create" element={<CreateQuiz />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}