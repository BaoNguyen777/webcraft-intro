# WebCraft Intro

A standalone, conversion-focused creative agency website for WebCraft.

## Stack
- Next.js 15 / React 19 / TypeScript
- Framer Motion for reveal and interaction
- Lenis for smooth scrolling (automatically disabled for reduced-motion preferences)
- Tailwind CSS 4 tooling with custom responsive CSS

## Local development
```bash
npm install
npm run dev
```

## Production
```bash
npm run build
npm start
```

## Lead form configuration
Set at least one of these public environment variables in Vercel before launch:
- `NEXT_PUBLIC_MESSENGER_URL`: full Messenger page URL
- `NEXT_PUBLIC_ZALO_URL`: Zalo OA / contact URL
- `NEXT_PUBLIC_CONTACT_EMAIL`: inbox for mailto submissions

The form validates the required contact fields. If a destination is configured, it opens that channel and copies the lead brief so it can be pasted into the conversation. Without a configured destination, it copies the brief and shows an instruction; configure a real business contact before publishing campaigns.

## Content notes
The selected-work cards are visual concept showcases, not claims of completed client case studies. Replace with approved project screenshots and live links before using them as portfolio proof.
