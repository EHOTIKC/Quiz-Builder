import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/db';

interface QuestionInput {
  type: string;
  text: string;
  options?: string[];
}

interface PrismaQuestion {
  id: string;
  type: string;
  text: string;
  options: string;
  quizId: string;
}

export const quizController = {
  createQuiz: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { title, questions } = req.body;

      if (!title || !Array.isArray(questions)) {
        res.status(400).json({ error: 'Title and questions array are required' });
        return;
      }

      const newQuiz = await prisma.quiz.create({
        data: {
          title,
          questions: {
            create: questions.map((q: QuestionInput) => ({
              type: q.type,
              text: q.text,
              options: JSON.stringify(q.options || []),
            })),
          },
        },
        include: {
          questions: true,
        },
      });

      res.status(201).json(newQuiz);
    } catch (error) {
      next(error);
    }
  },

  getAllQuizzes: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const quizzes = await prisma.quiz.findMany({
        include: {
          _count: {
            select: { questions: true },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      const formattedQuizzes = quizzes.map((quiz: any) => ({
        id: quiz.id,
        title: quiz.title,
        questionsCount: quiz._count.questions,
      }));

      res.json(formattedQuizzes);
    } catch (error) {
      next(error);
    }
  },

  getQuizById: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;

      const quiz = await prisma.quiz.findUnique({
        where: { id: id as string },
        include: { questions: true },
      });

      if (!quiz) {
        res.status(404).json({ error: 'Quiz not found' });
        return;
      }

      const formattedQuiz = {
        id: quiz.id,
        title: quiz.title,
        createdAt: quiz.createdAt,
        questions: (quiz as any).questions.map((q: PrismaQuestion) => ({
          ...q,
          options: JSON.parse(q.options),
        })),
      };

      res.json(formattedQuiz);
    } catch (error) {
      next(error);
    }
  },

  deleteQuiz: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;

      await prisma.quiz.delete({
        where: { id: id as string },
      });

      res.json({ message: 'Quiz successfully deleted' });
    } catch (error) {
      next(error);
    }
  },
};