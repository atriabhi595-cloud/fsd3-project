# Student CRUD project

## 1. Connect MongoDB Atlas
- In `backend/.env`, replace `<password>` with your database user's password. Keep MONGO_URI on one line.
  If the password has characters such as @ # / :, URL-encode them (@ becomes %40).
- In Atlas, open Network Access and allow your IP address.

## 2. Run the backend (terminal 1)
    cd backend
    npm install
    npm run seed     # adds 5 sample students; edit seed.js for real details
    npm run dev

## 3. Run the frontend (terminal 2)
    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

## Deploying on Render
- Backend variables: MONGO_URI, NODE_ENV=production, CLIENT_URL=<frontend URL, no trailing slash>
- Frontend variable: VITE_API_BASE_URL=<backend URL>/api (redeploy after changing it)
- Static site rewrite: /* to /index.html
- Atlas Network Access must also allow Render's outbound IP addresses.
