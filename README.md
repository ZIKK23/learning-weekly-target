# Learning Weekly Target

A web app that helps students keep up with online courses. They choose modules and study days for the week, work through the lessons, and keep a streak.

It was our capstone for ASAH, a program by Dicoding and Accenture, and won Best Capstone Project. The [case study](https://hilmizikri.dev/projects/learning-weekly-target/) explains my part and the main decisions.

![The dashboard, with today's goal, the lesson in progress, and a four-day streak](docs/images/dashboard.webp)

|                                                                           |                                                                       |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| ![A lesson, with the modules and finished parts beside it](docs/images/lesson.webp) | ![The leaderboard, sorted by streak](docs/images/leaderboard.webp) |

All screenshots use sample data.

## What it does

- **Weekly target:** students pick their modules and study days for the week.
- **Lessons:** each class has modules, and each module has short lessons to read and finish.
- **Progress:** the dashboard shows today's goal, study time this week, and what is left.
- **Streak and leaderboard:** finishing a module extends the streak, and the ten longest streaks are listed.
- **Email:** a reminder every morning and a summary every Sunday evening.

## How it works

```mermaid
flowchart TB
  Browser[React app in the browser] -- JWT --> API
  subgraph Server[Express server]
    API[API routes]
    Jobs[Scheduled jobs]
  end
  API -- SQL --> DB[(PostgreSQL on Supabase)]
  Jobs -- SQL --> DB
  Jobs -- reminders and summaries --> Mail[SMTP email]
```

- **A module is finished when all its lessons are.** The app works that out when it reads the data, so there is no separate "finished" column that could disagree with the lessons.
- **A streak grows at most once a day.** It carries over from Sunday to Monday, and starts again at 1 after a missed day.
- **The database moved without a rewrite.** The app started on MySQL. A small adapter gives PostgreSQL the same interface, so only the SQL that differs had to change.
- **Emails go only to students with a target for the week.** The jobs run inside the API server, so they stop when it does.

## Stack

| Part     | Built with                                   |
| -------- | -------------------------------------------- |
| App      | React 19, React Router, Vite, Tailwind CSS   |
| API      | Node.js, Express 5, JSON Web Tokens          |
| Data     | PostgreSQL on Supabase, plain SQL with `pg`  |
| Email    | Nodemailer, node-cron                        |
| Tests    | Node's built-in test runner                  |

## Structure

```
src/                          React app: pages, components, and one API client
backend/server.js             Server entry: routes and scheduled jobs
backend/src/controllers/      Request handlers and SQL
backend/src/middlewares/      Login and weekly target checks
backend/src/cron/             Daily reminder and weekly summary
backend/src/config/           Database adapter and email connection
backend/supabase_schema.sql   Tables and sample data
```

## Run it

You need Node 20.19 or newer, a Supabase project, and an SMTP account for the emails.

1. In the Supabase SQL editor, run `backend/supabase_schema.sql` once.
2. Start the API:

   ```bash
   cd backend
   npm install
   cp .env.example .env   # fill in your own values
   npm start
   ```

3. In a second terminal, start the app from the project folder:

   ```bash
   npm install
   npm run dev
   ```

Open http://localhost:5173 and sign in with the email of a sample user from the `users` table. For `DATABASE_URL`, use the Session pooler address from Supabase.

Run `npm test` in `backend/` for the streak tests.

## Status

The capstone is finished and the app is no longer online. Two limits remain:

- Signing in needs only a registered email. There is no password, so don't put real data in it.
- Only the streak has automated tests.

The interface mixes Indonesian and English, and the sample lessons are in Indonesian.
