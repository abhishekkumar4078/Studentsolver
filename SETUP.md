# StudentSolve — Installation & Setup Guide

## Architecture Overview
- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts
- **Authentication & Database**: Firebase Authentication (Google Sign-In) + Cloud Firestore (`firebase-applet-config.json`, `firebase-blueprint.json`, `firestore.rules`)
- **Relational SQL Reference**: `database/studentsolve_schema.sql`

## Local Setup & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server on port 3000:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Lint TypeScript and Firestore security rules:
   ```bash
   npm run lint
   npx eslint firestore.rules
   ```

## Authentication & Admin Role Setup
- **Student Sign-In / Sign-Up**: Click **Login** or **Sign Up** in the navigation bar and authenticate with Google Sign-In.
- **Administrator Access**: The bootstrapped administrator email configured in `firestore.rules` and `src/lib/firebase.ts` automatically gains access to the **Admin Panel** upon signing in with a verified Google account.
- **Seeding Initial Firestore Content**: When the administrator signs in for the first time, the starter catalog (Study Materials, Question Bank, Projects, Announcements, Tools, Pages, Settings) initializes automatically in Firestore, and can also be re-synced anytime from the Admin Dashboard.
