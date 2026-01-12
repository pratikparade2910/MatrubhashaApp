# Academic Test Platform

A professional, minimalistic Next.js PWA for academic testing and evaluation.

## Features

- **Student Features**
  - Browse and apply for academic tests
  - Upload payment proofs
  - Submit test work
  - View scores and feedback
  - Track application status

- **Admin Features**
  - User management
  - Test CRUD operations
  - Payment approval system
  - Marks verification and scoring
  - Top students leaderboard
  - Platform analytics and reports

- **Technical Features**
  - JWT authentication with HTTP-only cookies
  - Role-based access control (User/Admin)
  - PWA support with offline fallback
  - Light/Dark theme toggle
  - Responsive design
  - Type-safe API layer
  - Form validation with Zod

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State Management:** React Query / SWR
- **Forms:** react-hook-form + Zod
- **Authentication:** JWT (HTTP-only cookies)
- **Notifications:** react-hot-toast

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `NEXT_PUBLIC_API_BASE_URL` with your backend API URL.

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── tests/             # Test browsing and application
│   ├── payments/          # Payment management
│   ├── marks/             # Marks submission and viewing
│   ├── admin/             # Admin dashboard
│   └── profile/           # User profile
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui components
│   ├── auth/             # Authentication components
│   ├── navigation/       # Navigation components
│   └── admin/            # Admin-specific components
├── lib/                   # Utilities and configuration
│   ├── api/              # API client and endpoints
│   ├── context/          # React contexts
│   ├── validations/      # Zod schemas
│   └── utils/            # Utility functions
└── public/               # Static assets
```

## API Integration

All API calls are centralized in `lib/api/`. The base URL is configured via environment variable:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

## Authentication

The platform uses JWT tokens stored in HTTP-only cookies for secure authentication. Users can register, login, reset passwords, and access role-based features.

## PWA Support

The app includes a service worker for offline functionality and can be installed as a standalone app on mobile and desktop devices.

## Design Philosophy

The UI follows a minimalistic design philosophy:
- Clean, focused layouts
- Plenty of whitespace
- Clear typography hierarchy
- Subtle animations only where helpful
- Accessible and keyboard-navigable
- Status badges for payment/application states

## License

MIT
