# Next.js 15 Features Implementation

This project demonstrates all the major features introduced in Next.js 15, including async request APIs, updated caching behavior, enhanced forms, improved server actions, and more.

## 🚀 Next.js 15 Features Implemented

### 1. Async Request APIs

Next.js 15 introduces async versions of `headers()`, `cookies()`, and `searchParams` for improved handling of request data.

**Implementation:**
- ✅ `app/actions/forms.ts` - Server actions using async `headers()` and `cookies()`
- ✅ `app/blog/page.tsx` - Async `searchParams` for filtering
- ✅ `app/features/page.tsx` - Demonstrates async `headers()` API

```typescript
// Example usage
const headersList = await headers();
const cookieStore = await cookies();

// In page components
interface PageProps {
  readonly searchParams: Promise<{ query?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  // Use params.query
}
```

### 2. Updated Caching Behavior

Caching is now **disabled by default** in Next.js 15, giving you more control and predictability.

**Configuration per route:**
```typescript
// app/features/page.tsx
export const dynamic = 'force-dynamic'; // Always fetch fresh
export const revalidate = 0; // Disable caching
export const fetchCache = 'default-cache';
export const runtime = 'nodejs';
```

**Implementation:**
- ✅ `next.config.ts` - Global caching configuration
- ✅ `app/features/page.tsx` - Route-specific cache configuration
- ✅ Per-route cache control using segment config

### 3. Enhanced Forms with Progressive Enhancement

Better form handling with `useFormState` and `useFormStatus` hooks.

**Implementation:**
- ✅ `app/contact/ContactForm.tsx` - Progressive enhancement
- ✅ Real-time validation and error handling
- ✅ Loading states with `useFormStatus`
- ✅ Form submission without JavaScript

```typescript
'use client';
import { useFormState, useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>Submit</button>;
}

export default function MyForm() {
  const [state, formAction] = useFormState(serverAction, initialState);
  return <form action={formAction}>...</form>;
}
```

### 4. Improved Server Actions

Enhanced server actions with better security, performance, and simpler patterns.

**Implementation:**
- ✅ `app/actions/forms.ts` - Server actions with validation
- ✅ Rate limiting using cookies
- ✅ Input sanitization
- ✅ Error handling and user feedback
- ✅ Path revalidation after mutations

**Features:**
- Input validation and sanitization
- CSRF protection (built-in)
- Rate limiting with cookies
- Comprehensive error handling
- Type-safe with TypeScript

```typescript
'use server';

export async function submitForm(prevState, formData: FormData) {
  // Validation
  // Processing
  // Database operations
  revalidatePath('/contact');
  return { success: true, message: 'Success!' };
}
```

### 5. Turbopack Performance Improvements

Major performance boosts from Turbo with faster startup and compilation.

**To use Turbopack:**
```bash
npm run dev -- --turbo
```

**Benefits:**
- ⚡ Up to 700x faster updates
- 🚀 Faster cold starts
- 📦 Optimized for scale
- 🔄 Instant HMR

### 6. Self-Hosting Options

Enhanced self-hosting with Docker support and standalone output.

**Implementation:**
- ✅ `next.config.ts` - `output: 'standalone'` for Docker
- ✅ Optimized for containerization
- ✅ Smaller bundle sizes

**Docker Deployment:**
```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "server.js"]
```

### 7. Instrumentation Support

New `instrumentation.ts` file for monitoring and debugging.

**Implementation:**
- ✅ `instrumentation.ts` - Server monitoring and error tracking
- ✅ Memory usage tracking
- ✅ Error logging
- ✅ Performance monitoring
- ✅ Ready for Sentry, OpenTelemetry, DataDog

```typescript
// instrumentation.ts
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Initialize monitoring services
    console.log('Server instrumentation initialized');
    // Setup Sentry, OpenTelemetry, etc.
  }
}
```

### 8. TypeScript Support for next.config

Full TypeScript support with type checking and autocomplete.

**Implementation:**
- ✅ `next.config.ts` - Fully typed configuration
- ✅ Compile-time type checking
- ✅ IDE autocomplete support

```typescript
import type { NextConfig } from 'next';

const config: NextConfig = {
  // All options are fully typed
  typescript: { ignoreBuildErrors: false },
  images: { formats: ['image/avif', 'image/webp'] },
  // ... more config
};

export default config;
```

### 9. ESBuild 0.19 Support

Faster builds with esbuild 0.19 integration.

**Benefits:**
- Faster transpilation
- Better tree-shaking
- Smaller bundles
- Improved performance

## 📁 Project Structure

```
next-ap/
├── app/
│   ├── actions/
│   │   └── forms.ts              # Server actions with validation
│   ├── blog/
│   │   ├── [slug]/
│   │   │   └── page.tsx          # Dynamic blog post pages
│   │   └── page.tsx              # Blog listing with async searchParams
│   ├── contact/
│   │   ├── ContactForm.tsx       # Enhanced form with useFormState
│   │   └── page.tsx              # Contact page
│   ├── features/
│   │   └── page.tsx              # Demonstrates Next.js 15 features
│   ├── portfolio/
│   │   ├── [slug]/
│   │   │   └── page.tsx          # Dynamic portfolio pages
│   │   └── page.tsx              # Portfolio listing
│   ├── components/
│   │   ├── Header.tsx            # Navigation with active states
│   │   ├── Footer.tsx            # Site footer
│   │   └── ...                   # Other reusable components
│   ├── layout.tsx                # Root layout with metadata
│   ├── page.tsx                  # Homepage
│   ├── loading.tsx               # Global loading UI
│   └── not-found.tsx             # 404 page
├── instrumentation.ts            # Server monitoring and debugging
├── next.config.ts                # Typed Next.js configuration
└── tsconfig.json                 # TypeScript configuration
```

## 🎯 Key Features by Page

### Contact Page (`/contact`)
- ✅ Server actions for form submission
- ✅ Progressive enhancement
- ✅ Real-time validation
- ✅ Loading states
- ✅ Rate limiting
- ✅ Success/error feedback

### Blog Page (`/blog`)
- ✅ Async searchParams for filtering
- ✅ Category filtering via URL params
- ✅ Dynamic routing for blog posts
- ✅ Static generation with `generateStaticParams`

### Features Page (`/features`)
- ✅ Demonstrates all Next.js 15 features
- ✅ Live server information using async headers()
- ✅ Route-specific caching configuration
- ✅ Dynamic data fetching

### Portfolio Page (`/portfolio`)
- ✅ Dynamic routes for project details
- ✅ Optimized images
- ✅ Static generation for performance

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run with Turbopack (faster)
npm run dev -- --turbo

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🔒 Security Features

- ✅ CSRF protection (built-in with Server Actions)
- ✅ Input sanitization
- ✅ Rate limiting using cookies
- ✅ Security headers in next.config.ts
- ✅ HTTPOnly cookies
- ✅ XSS protection

## 📊 Monitoring & Debugging

The `instrumentation.ts` file provides:
- Server startup monitoring
- Memory usage tracking
- Error logging
- Performance metrics
- Ready for production monitoring services

## 🚢 Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Docker
```bash
docker build -t next-ap .
docker run -p 3000:3000 next-ap
```

### Standalone Output
The project is configured with `output: 'standalone'` for optimized self-hosting.

## 📚 Learn More

- [Next.js 15 Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Caching in Next.js 15](https://nextjs.org/docs/app/building-your-application/caching)

## 🤝 Contributing

Contributions are welcome! This project serves as a reference implementation for Next.js 15 features.

## 📝 License

MIT License - feel free to use this project as a starting point for your Next.js 15 applications!
