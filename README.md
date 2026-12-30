# ONYES AI

**One AI. Endless Possibilities.**

ONYES is a web-based AI workspace. This repository contains the first working foundation: a responsive chat interface and a secure server-side connection to the Google Gemini API.

## Product vision

See [ROADMAP.md](./ROADMAP.md) for the expanded plan, including game creation, app and website building, charts, blueprints, voice and natural AI conversations. These are planned capabilities, not all available in the current prototype.

## User accounts

ONYES uses Supabase Authentication for email/password sign-up, login, email verification (when enabled in Supabase), and sign-out.

1. Create a project at https://supabase.com/.
2. In **Project Settings → API**, copy the Project URL and anon/public key.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local` locally and to your hosting provider's environment variables in production.
4. In **Authentication → URL Configuration**, set the Site URL to your deployed ONYES URL and add the required redirect URLs.
5. In **Authentication → Providers → Email**, enable email sign-ups and email confirmation. Configure email delivery before public launch.

The anon/public key is intended for browser use. Never expose a Supabase service-role key in frontend code. The chat API checks the signed-in user's access token. Authentication will remain unavailable until the Supabase settings are configured.

## Current features

- Responsive dark-mode ONYES interface
- Chat interface with starter prompts
- Server-side AI requests (the API key is never sent to the browser)
- Loading and error states
- Clear-conversation control

Image Studio, Video Studio, Voice and other tools are shown as future modules. They are not connected yet.

## Run locally

1. Install Node.js (version 20 or newer).
2. Clone this repository and open its folder in a terminal.
3. Install packages:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env.local`.
5. Add your Gemini API key to `GEMINI_API_KEY` in `.env.local`. Keep this key private and never commit `.env.local`.
6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000.

The chat route uses the Gemini Developer API. Free-tier availability and quotas depend on Google's current model, region and account rules. Check the official pricing page before relying on a particular quota: https://ai.google.dev/gemini-api/docs/pricing

## Deploy

Deploy this Next.js project to a host that supports server-side Next.js routes, such as Vercel. Add `GEMINI_API_KEY` and optionally `GEMINI_MODEL` as server environment variables in the hosting dashboard.

GitHub Pages alone cannot run the `/api/chat` server route. Do not put an API key in frontend code or a `NEXT_PUBLIC_` variable.

## Roadmap

1. Chat foundation (current)
2. Conversation history and user accounts
3. Image generation and image editing
4. Video generation
5. Voice input and speech output
6. Web research and file uploads
7. Coding and productivity tools
8. Safety, privacy, usage limits and monitoring

## Important

This is an early prototype, not yet a complete all-purpose AI. New capabilities must be integrated with their own reliable providers, tested, and clearly labelled before being presented as available.