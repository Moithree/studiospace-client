# StudioSpace — Peer-to-Peer Creative Workspace & Production Studio Sharing Platform

**Live Site URL:** `https://studiospace-client-taupe.vercel.app`

## Key Features
- **Interactive Studio Discovery:** Browse studios by category (Photo Studios, Sound Stages, Podcast Rooms, Music Suites, Art Workshops) or search by studio name and location.
- **Full Host CRUD Management:** Authenticated hosts can add new studios (`/add-studio`), view owned spaces (`/my-listings`), edit details (`/studios/edit/[id]`), and delete listings with confirmation.
- **Double-Booking Prevention:** Backend overlap validation checks existing `Confirmed` reservations before saving conflicting time slots.
- **HTTPOnly JWT Cookie Security:** Protected write/update/delete routes verify JWT tokens stored in HTTPOnly cookies and return `401 Unauthorized` when missing or invalid.
- **Booking Lifecycle & Cancellation:** Creators reserve slots with `Pending` status, view reservations on `/my-bookings`, and cancel pending bookings.
- **Light / Dark Theme & Custom 404:** System-wide light/dark mode toggle, Sonner toast feedback, empty states, and a branded 404 page.

## Tech Stack
- **Frontend:** Next.js (App Router), Tailwind CSS, Sonner
- **Authentication & Security:** BetterAuth, JWT, HTTPOnly Cookies
- **Backend & Database:** Node.js, Express.js, MongoDB

## Local Setup Steps
1. Clone both the client and server repositories and install dependencies with `npm install` inside each folder.
2. Create `.env` in `server-app` with `PORT=5000`, `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL=http://localhost:3000`.
3. Create `.env.local` in `client-app` with `NEXT_PUBLIC_API_URL=http://localhost:5000` and BetterAuth/Google auth variables.
4. Start the backend server (`npm run dev` or `node index.js`) and frontend app (`npm run dev`).

## Examiner Test Credentials
- **Email:** `examiner.studiospace@example.com`
- **Password:** `StudioPass1`
## Key Features
- Browse studios with search and filtering
- Protected studio creation, details, and booking flow
- Booking overlap prevention and user booking management

## Tech Stack
- Frontend: Next.js, React, Tailwind CSS
- Backend: Node.js, Express.js, MongoDB
- Authentication & Deployment: Auth cookies/JWT, Vercel

## Local Setup
1. Install dependencies: 
pm install
2. Configure environment variables in .env.local
3. Start development server: 
pm run dev
"@ | Add-Content -Path "README.md" -Encoding utf8
git add README.md
git commit -m "docs: add local setup guide to README"

@"

## Live Deployment & Test Credentials
- Live URL: https://studiospace-client-taupe.vercel.app
- Test Email: testuser@studiospace.app
- Test Password: Moithree
