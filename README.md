<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/8580e0a0-e22d-4bc1-aa35-396fa6f6b4d8

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy on Vercel

1. **Push your code to Git** (GitHub, GitLab, or Bitbucket). If the project is not a repo yet:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Go to [vercel.com](https://vercel.com)** and sign in (GitHub/GitLab/Bitbucket).

3. **Import the project**
   - Click **Add New… → Project**
   - Import your repository
   - Vercel will detect **Vite** and use:
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
   - Click **Deploy**

4. **(Optional) Environment variables**  
   If you use `GEMINI_API_KEY` or other env vars:
   - Project → **Settings → Environment Variables**
   - Add each variable for **Production** (and Preview if needed)

5. After deployment you get a URL like `https://your-project.vercel.app`. Each push to your main branch will trigger a new deployment.
