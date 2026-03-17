# HRTC Bus Schedule Tracker

A modern, responsive web application for tracking Himachal Road Transport Corporation (HRTC) bus schedules. Built with Next.js and Tailwind CSS.

## Features

- **Comprehensive Data**: 70+ detailed daily schedules covering Chandigarh-Delhi, Chandigarh to all 12 HP districts, and popular Mohali routes.
- **Real-time Search**: Instant client-side filtering by Origin, Destination, and Date.
- **Beautiful UI**: Modern glassmorphism design using the official HRTC green palette.
- **Mobile Responsive**: Fully optimized for phones, tablets, and desktops.
- **Dynamic Bus Cards**: Distinct visual styles for Ordinary, Him-Gaurav AC, and Himsuta Volvo buses.

## Local Development

1. Ensure you have Node.js 18+ installed.
2. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment Options

This app is statically exportable and highly optimized. You have several free, easy options for deploying this Next.js app to the internet:

### Option 1: Vercel (Recommended & Easiest)

Vercel is the creator of Next.js and provides the easiest deployment flow.

1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Go to [Vercel.com](https://vercel.com) and sign up with your Git account.
3. Click **Add New Project** and select your repository.
4. Leave all settings as default (Framework Preset: Next.js).
5. Click **Deploy**. Your site will be live on a `.vercel.app` domain in about 2 minutes.

### Option 2: Netlify

Netlify is another excellent platform for free Next.js hosting.

1. Push your code to Git.
2. Create an account at [Netlify.com](https://www.netlify.com).
3. Click **Add new site** -> **Import an existing project**.
4. Connect your Git provider and select the repo.
5. Build Command: `npm run build`
6. Publish directory: `.next`
7. Click **Deploy Site**.

### Option 3: Docker (For custom VPS/AWS/DigitalOcean)

If you want to host it on your own server using Docker, create a `Dockerfile` in the root:

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
# Uncomment the following line in case you want to disable telemetry during runtime.
# ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

Then in `next.config.ts`, add:
```typescript
const nextConfig = {
  output: 'standalone',
};
export default nextConfig;
```

Run with: `docker build -t hrtc-tracker .` and `docker run -p 3000:3000 hrtc-tracker`.

## Technologies Used
- Next.js (App Router)
- React 19
- Tailwind CSS v4
- TypeScript
- Inter Font

---
*Disclaimer: This is a demo application using mock data. For real bookings, please visit the official HRTC website.*
