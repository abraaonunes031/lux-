# Lux Prime - Node.js + PostgreSQL (Railway-ready)
This package contains a minimal complete app using Node.js + PostgreSQL and a simple frontend.
## Features
- Auth (register/login) with JWT
- Admin panel to set PIX key (supports CPF/CNPJ/celular/email/aleatoria)
- Pix display on public page
- PostgreSQL schema included
## How to deploy (Railway)
1. Create an account at https://railway.app
2. Create a new project and connect a PostgreSQL plugin (Railway will give you a `DATABASE_URL` env var)
3. Create a new service -> Deploy from GitHub or Deploy from Container. You can also deploy by uploading this project.
4. Set environment variables:
   - `DATABASE_URL` (provided by Railway)
   - `JWT_SECRET` (your secret)
   - `NODE_ENV=production`
5. Start command: `npm run start`
6. After deploy, open the app URL. Use the register page to create a user. To make a user admin, you can run the SQL:
   `UPDATE users SET is_admin = true WHERE email = 'you@you.com';`
7. Login as admin and go to /admin.html to set PIX key.
## Local run
- Install dependencies: `npm install` (run in project root)
- Ensure you have PostgreSQL and set `DATABASE_URL`
- `npm run start`
