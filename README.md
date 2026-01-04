# Formic Design Extension

A full-stack application built with React, Express, and PostgreSQL.

## Prerequisites

- Node.js (v18 or higher recommended)
- PostgreSQL database (for production, or use in-memory storage for development)

## Local Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory (optional for development if using in-memory storage):

```bash
# Database connection (required for database operations)
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

# Server port (defaults to 5000)
PORT=5000

# Node environment
NODE_ENV=development
```

**Note:** The project currently uses in-memory storage by default, so `DATABASE_URL` is only required if you want to use PostgreSQL. If you do set up a database, you'll need to run migrations:

```bash
npm run db:push
```

### 3. Run the Development Server

The project has two development modes:

**Option A: Run everything together (recommended)**
```bash
npm run dev
```

This runs the Express server with Vite middleware, serving both the API and the React client on port 5000.

**Option B: Run client and server separately**

Terminal 1 (Server):
```bash
npm run dev
```

Terminal 2 (Client):
```bash
npm run dev:client
```
(Note: The client dev server will run on port 3000)

### 4. Access the Application

Open your browser and navigate to:
- http://localhost:3000

## Available Scripts

- `npm run dev` - Start the development server (serves both API and client)
- `npm run dev:client` - Start only the Vite dev server for the client (on port 3000)
- `npm run build` - Build the project for production
- `npm run start` - Start the production server
- `npm run check` - Type check the TypeScript code
- `npm run db:push` - Push database schema changes to PostgreSQL

## Project Structure

- `client/` - React frontend application
- `server/` - Express backend API
- `shared/` - Shared TypeScript schemas
- `attached_assets/` - Static assets

## Notes

- The server runs on port 3000 by default (configurable via `PORT` env variable)
- In development mode, Vite middleware handles the client
- In production mode, static files are served from `dist/public`
- The project uses Drizzle ORM for database operations (if configured)

## Deployment to Netlify

This project is configured for deployment to Netlify as a static site.

### Prerequisites

- A Netlify account
- Your project pushed to a Git repository (GitHub, GitLab, or Bitbucket)

### Deployment Steps

1. **Push your code to Git**
   ```bash
   git add .
   git commit -m "Prepare for Netlify deployment"
   git push
   ```

2. **Deploy via Netlify Dashboard**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository
   - Netlify will automatically detect the `netlify.toml` configuration
   - Click "Deploy site"

3. **Deploy via Netlify CLI** (Alternative)
   ```bash
   # Install Netlify CLI globally
   npm install -g netlify-cli
   
   # Login to Netlify
   netlify login
   
   # Deploy
   netlify deploy --prod
   ```

### Configuration

The project includes a `netlify.toml` file with the following settings:
- **Build command**: `npm run build:netlify` (builds only the client)
- **Publish directory**: `dist/public`
- **SPA redirects**: All routes redirect to `index.html` for client-side routing
- **Security headers**: Configured for production

### Environment Variables

If you need environment variables in Netlify:
1. Go to Site settings → Environment variables
2. Add any required variables (e.g., `DATABASE_URL` if you add API routes later)

### Custom Domain

After deployment, you can add a custom domain in Netlify:
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow the DNS configuration instructions

**Note**: Currently, the app has no API routes, so it deploys as a static site. If you add Express API routes later, you'll need to convert them to Netlify Functions or deploy the backend separately.

