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

## Content administration

The Laravel content admin lives in `backend`. Follow `backend/README.md` to install dependencies, configure the database, create an administrator, and start the API. Run `php artisan storage:link` in `backend` so uploaded images are publicly served.

When running locally, the Next.js development server connects to Laravel at `http://127.0.0.1:8000/api/v1/content` by default. Start the Laravel server in `backend` before opening the website. For deployments or a different backend host, set the server-side `BCN_CONTENT_API_URL` environment variable in the Next.js runtime (not a `NEXT_PUBLIC_` variable) and restart/redeploy Next.js:

```env
BCN_CONTENT_API_URL=http://localhost:8000/api/v1/content
```

The website requests published content on each page request without caching, so saving/publishing an admin edit is reflected on the next page load or refresh. If the API is unavailable, the website remains usable with bundled defaults and logs the connection problem in the Next.js server output. Uploaded `media/...` paths are resolved against the Laravel host automatically.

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
