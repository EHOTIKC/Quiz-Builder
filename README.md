# Quiz Builder

A full-stack web application that allows users to create custom quizzes with various types of questions, view them in detail, and manage them via a centralized dashboard.

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4, React Router
- **Backend:** Node.js, Express, TypeScript, Prisma ORM
- **Database:** SQLite (local file-based)

---

## Project Structure

```text
quiz-builder/
├── backend/                 # Express API Server
│   ├── prisma/              # Prisma schema and SQLite database
│   ├── src/
│   │   ├── config/          # Database initialization
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── frontend/                # React SPA Application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/           # Dashboard, Create Quiz, Quiz Details
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── package.json
└── README.md
```

---

## Prerequisites

Before running the project, make sure you have the following installed:

- Node.js (v18 or newer recommended)
- npm

You can verify your installation:

```bash
node -v
npm -v
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd quiz-builder
```

Install all dependencies for the root project, frontend, and backend:

```bash
npm install
```

---

## Environment Variables

Navigate to the backend directory:

```bash
cd backend
```

Create a `.env` file:

```text
backend/
└── .env
```

Add the following content:

```env
DATABASE_URL="file:./prisma/dev.db"
```

---

## Database Initialization

While still inside the `backend` directory, initialize the SQLite database:

```bash
npx prisma db push
```

This command will:

- Create the SQLite database (if it does not already exist)
- Generate all required database tables from the Prisma schema

Return to the project root:

```bash
cd ..
```

---

## Running the Application

Start both the frontend and backend servers simultaneously:

```bash
npm run dev
```

Once started:

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |

The frontend automatically redirects to:

```
/quizzes
```

---

## Application Features

The application allows users to:

- Create quizzes
- Add multiple question types
- Edit question content before publishing
- Publish quizzes
- View quiz details
- Browse all created quizzes
- See the total number of questions in each quiz

---

## Supported Question Types

The quiz builder currently supports three different question types.

### Yes / No Question

Example:

```
Is JavaScript single-threaded?
```

---

### Text Input Question

Example:

```
What does DOM stand for?
```

---

### Multiple Choice Question

Example:

```
Which language is used with React?

- JavaScript
- Python
- Java
- C#
```

Multiple choice questions support editing each option individually.

---

## Creating a Sample Quiz

To quickly test the application:

1. Open:

   ```
   http://localhost:5173
   ```

2. Click **Create Quiz**.

3. Enter a quiz title.

Example:

```
JavaScript Basics
```

4. Add one or more questions using the buttons at the bottom of the page.

You may add:

- Yes / No questions
- Text Input questions
- Multiple Choice questions

5. Fill in the question text (and answer options if applicable).

6. Click **Save and Publish Quiz**.

7. You will automatically return to the dashboard.

8. Your newly created quiz will immediately appear with its question count.

---

## Development

Frontend and backend are separated into independent applications.

Frontend:

```
frontend/
```

Backend:

```
backend/
```

Both are started together via:

```bash
npm run dev
```

---

## Database

The project uses **SQLite** together with **Prisma ORM**.

Database file location:

```text
backend/prisma/dev.db
```

Schema location:

```text
backend/prisma/schema.prisma
```

---

## License

This project was created for educational purposes.