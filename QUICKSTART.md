# Quick Start Guide - Next.js 15 Features

## 🚀 Get Started in 3 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
# Standard mode
npm run dev

# With Turbopack (faster)
npm run dev:turbo
```

### 3. Open Browser
Navigate to `http://localhost:3000`

---

## 📍 Feature Showcase Pages

### `/features` - All Next.js 15 Features
- Live demonstration of async request APIs
- Caching behavior examples
- Complete feature overview
- Real-time server data

### `/contact` - Enhanced Forms & Server Actions
- Progressive enhancement
- Real-time validation
- Loading states
- Server-side processing
- Rate limiting
- Success/error handling

### `/blog` - Async SearchParams
- URL-based filtering with async searchParams
- Category navigation
- Search functionality
- Dynamic routing

### `/portfolio` - Dynamic Routes
- Project showcase
- Static generation
- Optimized images

---

## 🧪 Test the Features

### 1. Test Async Request APIs
```typescript
// Visit /features to see live server data
// The page uses: const headers = await headers();
```

### 2. Test Server Actions
```typescript
// Go to /contact and submit the form
// Features:
// - Progressive enhancement (works without JS)
// - Real-time validation
// - Rate limiting
// - Error handling
```

### 3. Test Async SearchParams
```typescript
// Navigate to /blog?category=Development
// The page uses: const params = await searchParams;
```

### 4. Test Caching
```typescript
// Check /features page source
// Look for: export const revalidate = 0;
// Refresh the page to see fresh data every time
```

### 5. Test Instrumentation
```bash
# Check your terminal after starting the dev server
# You'll see:
# 🚀 Server instrumentation initialized
# 💾 Memory Usage: {...}
# ✅ Server instrumentation completed
```

---

## 📂 Key Files to Explore

### Server Actions
`app/actions/forms.ts`
- Complete server action examples
- Input validation
- Rate limiting
- Cookie management

### Enhanced Forms
`app/contact/ContactForm.tsx`
- useFormState hook
- useFormStatus hook
- Progressive enhancement
- Error handling

### Route Configuration
`app/features/page.tsx`
- Caching configuration
- Dynamic vs static rendering
- Runtime selection

### Monitoring
`instrumentation.ts`
- Server initialization
- Memory monitoring
- Error tracking

### Configuration
`next.config.ts`
- Typed configuration
- Security headers
- Image optimization
- Self-hosting setup

---

## 🎯 Quick Examples

### 1. Create a Server Action
```typescript
// app/actions/myaction.ts
'use server';

import { headers, cookies } from 'next/headers';

export async function myAction(formData: FormData) {
  const headersList = await headers();
  const cookieStore = await cookies();
  
  // Process form data
  const name = formData.get('name');
  
  // Use headers
  const userAgent = headersList.get('user-agent');
  
  // Set cookies
  cookieStore.set('user_name', name as string);
  
  return { success: true };
}
```

### 2. Use in a Client Component
```typescript
// app/myform/MyForm.tsx
'use client';

import { useFormState } from 'react-dom';
import { myAction } from '../actions/myaction';

export default function MyForm() {
  const [state, formAction] = useFormState(myAction, null);
  
  return (
    <form action={formAction}>
      <input name="name" required />
      <button type="submit">Submit</button>
      {state?.success && <p>Success!</p>}
    </form>
  );
}
```

### 3. Configure Page Caching
```typescript
// app/mypage/page.tsx

// Disable caching (default in Next.js 15)
export const revalidate = 0;
export const dynamic = 'force-dynamic';

// Or enable caching
// export const revalidate = 60; // revalidate every 60 seconds
// export const dynamic = 'force-static'; // generate at build time

export default async function MyPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ query?: string }> 
}) {
  const params = await searchParams;
  return <div>Query: {params.query}</div>;
}
```

---

## 🔧 Scripts

```bash
# Development
npm run dev              # Start dev server
npm run dev:turbo        # Start dev server with Turbopack

# Production
npm run build            # Build for production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
```

---

## 🐛 Troubleshooting

### Issue: Forms not working
**Solution**: Make sure the form uses `action={formAction}` and the server action has `'use server'` directive.

### Issue: searchParams not working
**Solution**: Ensure the prop type is `Promise<{ ... }>` and you await it: `const params = await searchParams;`

### Issue: Headers/Cookies errors
**Solution**: Make sure you're awaiting: `const headers = await headers();`

### Issue: Caching too aggressive
**Solution**: Add `export const revalidate = 0;` to your page component.

---

## 📦 Production Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Docker
```bash
docker build -t next-ap .
docker run -p 3000:3000 next-ap
```

### Self-Hosting
```bash
npm run build
npm start
```

---

## 📚 Documentation

- **Complete Features**: See `NEXTJS15_FEATURES.md`
- **Implementation Details**: See `IMPLEMENTATION_SUMMARY.md`
- **Next.js Docs**: https://nextjs.org/docs

---

## ✅ Checklist

- [x] Async request APIs (headers, cookies, searchParams)
- [x] Updated caching behavior with route config
- [x] Enhanced forms with useFormState/useFormStatus
- [x] Improved server actions with security
- [x] Turbopack support for faster development
- [x] Self-hosting configuration
- [x] Instrumentation for monitoring
- [x] TypeScript support for next.config

---

## 🎉 You're Ready!

Visit `http://localhost:3000` and explore:
- `/` - Homepage
- `/features` - All Next.js 15 features showcase
- `/contact` - Enhanced forms demo
- `/blog` - Async searchParams demo
- `/about` - Company information
- `/services` - Services showcase
- `/portfolio` - Project portfolio

Happy coding with Next.js 15! 🚀
