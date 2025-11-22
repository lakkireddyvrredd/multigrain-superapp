# Multigrain Super App - Starter (Node.js backend + Angular frontend)

This starter includes:
- backend/  -> Node.js + Express + Mongoose API (tasks, expenses, notes, auth)
- frontend-angular/ -> Minimal Angular app with Dashboard + Tasks components

## Quick setup (local)
1. Backend:
   - cd backend
   - copy `.env.sample` to `.env` and edit
   - npm install
   - npm run dev
2. Frontend:
   - cd frontend-angular
   - npm install
   - install Angular CLI globally if needed: `npm i -g @angular/cli`
   - update `src/environments/environment.ts` if API URL differs
   - npm start

NOTE: This is a starter scaffold. Add validations, error handling, production configs, and UI polish.
