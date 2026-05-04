# MummyFavour

A modern fashion e-commerce platform built with React, Vite, Tailwind CSS, and Supabase.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory and add your Supabase credentials. Use `.env.example` as a template:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Deployment on Vercel

This project is fully prepared for Vercel deployment. It includes a `vercel.json` file to handle single-page application (SPA) routing.

### Steps to Deploy:
1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Log in to [Vercel](https://vercel.com).
3. Click **Add New** -> **Project**.
4. Import your repository.
5. In the **Configure Project** section:
   - Expand **Environment Variables**.
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with your actual Supabase credentials.
6. Click **Deploy**. Vercel will automatically detect that it's a Vite project and run the proper build commands.

## Architecture

- **Frontend:** React, React Router, UI/UX Animations via Framer Motion / Motion
- **Styles:** Tailwind CSS
- **Backend/Database:** Supabase (PostgreSQL, Storage)
- **Deployment Tooling:** Vite
