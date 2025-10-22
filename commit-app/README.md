# Commit - Psychological Accountability App

A powerful web application designed to help users break free from addictions through psychological accountability, streak tracking, and motivational reinforcement.

## Features

- **Psychological Onboarding**: Impactful splash screens that trigger commitment
- **Multi-factor Authentication**: Phone OTP and Google Sign-in
- **Empathetic Survey Flow**: Chat-style questions that create self-awareness
- **Flexible Pricing Plans**: Freedom Starter (₹599) and Total Control (₹2999)
- **Comprehensive Dashboard**: Track streaks, view stats, manage accountability
- **Smart Notifications**: Morning, midday, and evening reminders
- **Progress Analytics**: Visual graphs and milestone tracking
- **Relapse Management**: Honest reporting with encouraging recovery messages

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Firebase (Auth, Firestore, Cloud Messaging)
- **Payments**: Razorpay (ready for integration)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project (for production)
- Razorpay account (for payment processing)

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file with your Firebase and Razorpay credentials:
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
commit-app/
├── app/
│   ├── page.tsx              # Splash/Onboarding
│   ├── login/page.tsx        # Authentication
│   ├── survey/page.tsx       # Psychological survey
│   ├── pricing/page.tsx      # Plans & payment
│   ├── dashboard/page.tsx    # Main app dashboard
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── lib/
│   └── firebase.ts           # Firebase config & types
└── public/                   # Static assets
```

## Key Pages

### 1. Splash Screen (`/`)
- Three impactful slides with psychological messaging
- Animated background particles
- "I'm ready to change" CTA

### 2. Login (`/login`)
- Clean, motivational UI
- Phone and Google authentication options
- Rotating inspirational quotes

### 3. Survey (`/survey`)
- 6 empathetic, confrontational questions
- Chat-style progressive UI
- Emotional mirror moment
- Leads to pricing page

### 4. Pricing (`/pricing`)
- Two plan tiers with clear value props
- 50% limited-time offer banner
- Trust signals and security badges

### 5. Dashboard (`/dashboard`)
- **Commitments Tab**: Active habit tracking with streak counter
- **Stats Tab**: Weekly progress charts and milestone tracking
- **Accountability Tab**: Partner connection feature
- **Notifications Tab**: Daily reminder settings

## Design System

### Colors
- Background: `#0a0a0f` (dark gradient base)
- Primary: `#1a0f2e` (deep purple)
- Accent: `#ff6b35` (neon orange)
- Text: `#ffffff` (white)

### Typography
- Font: Inter (sans-serif)
- Weights: Regular (400), Semibold (600), Bold (700)

## Firebase Integration

### Collections Schema

**users**
- id, email, phone, createdAt, plan

**addiction_data**
- userId, habit, sinceWhen, attemptCount, createdAt

**progress_log**
- userId, date, status, streak, notes

**payments**
- userId, amount, plan, status, transactionId, createdAt

**notifications**
- userId, type, message, scheduledTime, enabled

## Deployment

Deploy to Vercel:

```bash
vercel deploy --prod
```

## Environment Variables

Required environment variables (see `.env.example`):

- Firebase: API Key, Auth Domain, Project ID, etc.
- Razorpay: Key ID and Secret

## Future Enhancements

- Push notification service worker
- Real-time accountability partner matching
- Advanced analytics with AI insights
- Mobile app (React Native)
- Admin dashboard for user management
- Community support groups

## License

Proprietary - All rights reserved

## Support

For issues or questions, contact support@commitapp.com
