This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Content admin

Every section of the site is editable at `/admin`. Copy `.env.example` to `.env.local`, set `MONGODB_URI`, `ADMIN_SESSION_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then run `npm run seed:admin` to create the admin account (run it again to change the password). Accounts live in the `users` collection with scrypt-hashed passwords.
Saved sections live in the `sections` collection; unsaved ones use the defaults in `src/content/site.ts`.
Uploaded images (logo, favicon, portfolio screenshots) are stored in Cloudflare R2: set the `R2_*` variables from `.env.example`. The bucket can stay private; the site serves images from `/brand` and `/media`.

## Prices and currency

- Prices are set in KES. Visitors see them in their local currency, detected from the host's IP country header (Vercel or Cloudflare) or their browser language, and can switch in the header.
- Each service can have fixed local prices (Services and prices → Local prices), by currency and optionally by country. These replace the converted price.
- Exchange rates come from ExchangeRate-API and refresh daily.
