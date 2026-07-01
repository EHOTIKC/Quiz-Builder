const API_URL = 'http://localhost:5000';

export interface Question {
  id?: string;
  type: 'boolean' | 'input' | 'checkbox';
  text: string;
  options: string[];
}

export interface Quiz {
  id: string;
  title: string;
  questionsCount?: number;
  questions?: Question[];
  createdAt?: string;
}

export const quizApi = {
  // 1. Отримати всі квізи
  getAllQuizzes: async (): Promise<Quiz[]> => {
    const res = await fetch(`${API_URL}/quizzes`);
    if (!res.ok) throw new Error('Failed to fetch quizzes');
    return res.json();
  },

  // 2. Отримати один квіз за ID
  getQuizById: async (id: string): Promise<Quiz> => {
    const res = await fetch(`${API_URL}/quizzes/${id}`);
    if (!res.ok) throw new Error('Quiz not found');
    return res.json();
  },

  // 3. Створити новий квіз
  createQuiz: async (quizData: { title: string; questions: Omit<Question, 'id'>[] }): Promise<Quiz> => {
    const res = await fetch(`${API_URL}/quizzes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quizData),
    });
    if (!res.ok) throw new Error('Failed to create quiz');
    return res.json();
  },

  // 4. Видалити квіз
  deleteQuiz: async (id: string): Promise<{ message: string }> => {
    const res = await fetch(`${API_URL}/quizzes/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete quiz');
    return res.json();
  }
};