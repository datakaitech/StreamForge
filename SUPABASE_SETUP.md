# Supabase Setup Guide for StreamForge

Follow these steps to connect your StreamForge application to a managed Supabase PostgreSQL database.

## 1. Create a Supabase Project
1.  Go to [supabase.com](https://supabase.com/) and sign in.
2.  Click **"New Project"**.
3.  Select your Organization.
4.  Enter a **Name** (e.g., `streamforge-db`).
5.  Set a strong **Database Password** (Save this! You will need it).
6.  Select a **Region** close to you.
7.  Click **"Create new project"**.

## 2. Get the Connection String
1.  Once the project is created, look for the **"Connect"** button in the top header (or go to **Project Settings** -> **Database**).
2.  Select **"ORM"** -> **"Prisma"**.
3.  **Mode**: Enable "Session" mode (Pooler is optional for this scale, but usually Supabase gives two URLs: Transaction (port 6543) and Session (port 5432). For Prisma migration, use the **Session** mode (port 5432) or the Direct connection string).
4.  Copy the URL. It looks like:
    ```
    postgresql://postgres.your-ref:[YOUR-PASSWORD]@aws-0-region.pooler.supabase.com:6543/postgres?pgbouncer=true
    ```
    *Note: If using the Transaction pooler (port 6543), you must add `?pgbouncer=true` and `&connection_limit=1`. For migrations, it is often safer to use the **Direct Connection** (port 5432) which bypasses the pooler.*

    **Recommended for Setup**: Use the **Direct Connection** string (usually port 5432, via "Direct Connection" toggle).

## 3. Update Environment Variables
1.  Open your project in VS Code.
2.  Open `.env` file.
3.  Replace the `DATABASE_URL` with your Supabase connection string.
    ```env
    DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.ref.supabase.co:5432/postgres"
    ```
    *(Replace `[YOUR-PASSWORD]` with the password you set in Step 1).*

## 4. Run Migrations
Run the following command in your terminal to create the database tables:

```bash
npx prisma migrate dev --name init_supabase
```

## 5. Deployment (Vercel)
1.  Go to your Vercel Project Settings -> **Environment Variables**.
2.  Add `DATABASE_URL` with the same value.
3.  Redeploy (or future deploys will now work).

## 6. Verify
1.  Restart your local server (`npm run dev`).
2.  The application is now connected to the cloud database!
