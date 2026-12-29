# Worklin

**Work anytime. Earn every hour.**

Worklin connects job seekers with individuals, businesses and organisations offering work. The initial launch is intended for Rwanda, with international expansion in mind.

## Project foundation
- Next.js App Router and TypeScript
- MongoDB connection helper
- Safe environment variable template
- Responsive marketplace landing page (being added)

## Product scope
- Worker and employer accounts and profiles
- Temporary, part-time, full-time, casual, skilled, unskilled and online jobs
- Job search, filters and matching
- Check-in/check-out, breaks and overtime
- Employer approval of hours and hourly earnings calculation
- Payment history, notifications, messaging and chat
- Account verification, complaints, disputes and fraud prevention
- Admin dashboard for users, listings, payments, subscriptions and fees
- Mobile money, bank transfers, multiple countries, currencies and languages

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set `MONGODB_URI`.
4. Run `npm run dev` and open `http://localhost:3000`.

Never commit database passwords or API secrets. Add production credentials in Vercel Project Settings → Environment Variables.

## Status
This is the initial application foundation. Authentication, database-backed jobs and profiles, time tracking, payments and admin workflows still require implementation and testing before production use.
