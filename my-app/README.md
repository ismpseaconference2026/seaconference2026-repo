# ISMP Southeast Asia Conference 2027

A marketing and registration landing page for the ISMP Southeast Asia Conference, built with Next.js, React, TypeScript, and Tailwind CSS.

## Overview

This repo contains a single-page conference website aimed at students and international attendees traveling to Bangkok, Thailand from March 11 to March 14, 2027.

Key features:
- Hero section with conference title, dates, location, and registration buttons
- Conference details section highlighting nature, faith, and workshop focus areas
- Embedded promotional video section
- Interactive schedule section with day switching
- Packing list section with travel recommendations and footnotes
- Sticky navigation bar with registration links

## Tech Stack

- Next.js 16.2.4
- React 19.2.4
- TypeScript 5
- Tailwind CSS v4
- ESLint

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available Scripts

- `npm run dev` - Start the Next.js development server
- `npm run build` - Build the app for production
- `npm run start` - Start the production server after build
- `npm run lint` - Run ESLint

## Project Structure

- `src/app/page.tsx` - Main page component that assembles the homepage sections
- `src/components/` - UI sections and shared layout components
  - `HeroSection.tsx`
  - `InfoSection.tsx`
  - `VideoPromoSection.tsx`
  - `ScheduleSection.tsx`
  - `PackingListSection.tsx`
  - `NavigationBar.tsx`
  - `Footer.tsx`
- `src/lib/conference.ts` - Conference data, schedule details, registration links, and packing list
- `public/` - Static assets used by the site

## Notes

- Registration buttons open separate Google Forms for Thailand and international attendees.
- The schedule data and packing list are defined in `src/lib/conference.ts`.
- The site uses client state to switch the active conference day in the schedule section.

## Announcements

Active announcements live in `announcementsList` in `src/lib/conference.ts` (newest first; the first entry is highlighted as "Latest"). The announcements below were removed from the site and can be added back over time as their dates get closer. Note: the "Registration Reminder" announcement also rendered an inline registration dropdown — see the note below the list.

```ts
{
  title: "Workshops Sign Up Form",
  message: "Sign ups for conference workshops are now open. Please fill out the form to indicate which workshops you would like to attend.",
  date: "March 11, 2027",
  cta: {
    text: "View Form",
    href: workshopInfo.workshopGoogleFormLink,
  },
},
{
  title: "Travel Information Update",
  message: "International travelers: travel information between the conference and the Thailand airport has been communicated to your mentors. Please reach out to your mentors if you have any questions.\nThailand attendees: travel information to and from the conference has been communicated through the LINE group. Please reach out to a mentor if you are not in the LINE group.",
  date: "March 11, 2027",
},
{
  title: "Canva Slides Assignment",
  message: "Please complete the Canva slides assignment as part of your conference preparation. Fill out the template with your information, download it as a PDF, and upload it to the form. This is a required pre-conference submission.",
  cta: {
    text: "View Assignment",
    href: "#canva-assignment",
  },
  date: "March 9, 2027",
},
{
  title: "Registration Reminder",
  message: "Don't forget to register for the conference! We have separate registration forms for Thailand-based and international participants. Please complete your registration as soon as possible.",
  date: "March 8, 2027",
},
```

To re-add one, paste the object at the top of `announcementsList` (keeping newest first). For the "Registration Reminder" announcement, `AnnouncementsSection.tsx` previously also rendered an inline `RegistrationDropdown` when `announcement.title === "Registration Reminder"`; re-add that block if you want the dropdown to appear inside the announcement card again.

## Deployment

This app can be deployed on Vercel or any hosting platform that supports Next.js.

If deploying manually:

```bash
npm run build
npm run start
```

## Spotify button (removed)

The Spotify playlist button that used to appear in the footer (next to the Instagram button) was removed. To add it back:

1. Add the playlist URL back to `socialLinks` in `src/lib/conference.ts`:

   ```ts
   export const socialLinks = {
     instagram: "https://www.instagram.com/ismp_seacon/",
     spotify: "https://open.spotify.com/playlist/0rGDwChR3pzIJ61FuZdKXC?si=78c65d333ca24ce1",
   };
   ```

   The URL above is the playlist that was linked before removal — `https://open.spotify.com/playlist/0rGDwChR3pzIJ61FuZdKXC` is the stable part (the `?si=...` query param is just a share token and can be dropped). If linking a different playlist, copy its URL from Spotify via **Share → Copy link to playlist**.

2. Re-add the button inside the footer's icon row (the `div` with `flex justify-center gap-4 mb-6`) in `src/components/Footer.tsx`, after the Instagram anchor:

   ```tsx
   <a
     href={socialLinks.spotify}
     target="_blank"
     rel="noopener noreferrer"
     className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-300 text-slate-700 transition hover:bg-slate-400"
     aria-label="Listen to our Spotify playlist"
   >
     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
       <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
     </svg>
   </a>
   ```
