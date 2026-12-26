# DevFlow

DevFlow is a full-stack Q&A community for developers, in the spirit of Stack Overflow. People can ask questions, answer them, vote, save questions, follow tags, build a reputation and earn badges, and get an AI-generated answer to start from.

## Features

- **Questions and answers:** ask, edit and delete questions with a Markdown editor and code highlighting; answer, vote and save to a collection.
- **AI answers:** generate a suggested answer with OpenAI, based on the question and your own draft.
- **Global search:** search questions, answers, users and tags from the navbar, with a type filter.
- **Recommended feed:** questions picked from the tags you've posted in and upvoted.
- **Tags and community:** browse tags and users with search, filters and pagination.
- **Profiles:** reputation, gold, silver and bronze badges, top tags, your questions and answers, and an edit profile page.
- **Find Jobs:** job listings from the JSearch API, filtered by keyword and country.
- **Auth:** email and password, GitHub and Google sign-in with Auth.js.
- **Light and dark themes**, responsive layout.

## Tech stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, MongoDB with Mongoose, Auth.js (next-auth v5), Zod, React Hook Form, Vercel AI SDK, Pino.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

All keys are listed in [`.env.example`](./.env.example):

| Key | What it's for |
| --- | --- |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `API_BASE_URL` | Base URL of the app's API routes (`https://<your-domain>/api` in production) |
| `AUTH_SECRET` | Auth.js secret |
| `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` | GitHub sign-in |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Google sign-in |
| `OPENAI_API_KEY` | AI-generated answers |
| `RAPID_API_KEY` | Find Jobs page (JSearch on RapidAPI) |

## Deploying to Vercel

1. Import the repository in Vercel.
2. Add the environment variables above, with `API_BASE_URL` set to your Vercel domain plus `/api`.
3. In MongoDB Atlas, allow connections from Vercel (Network Access).
4. Add `<your-domain>/api/auth/callback/github` and `<your-domain>/api/auth/callback/google` as callback URLs in your OAuth apps.
5. Deploy.
