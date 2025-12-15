import type { Metadata } from "next";
import { headers } from "next/headers";

// Next.js 15 Route Segment Config
// Demonstrates new caching behavior where caching is disabled by default
export const dynamic = 'force-dynamic'; // Always fetch fresh data
// export const dynamic = 'force-static'; // Generate at build time
// export const dynamic = 'auto'; // Let Next.js decide

export const revalidate = 0; // Disable caching (default in Next.js 15)
// export const revalidate = 60; // Revalidate every 60 seconds
// export const revalidate = false; // Cache indefinitely

export const fetchCache = 'default-cache';
// export const fetchCache = 'force-no-store'; // Never cache fetch requests
// export const fetchCache = 'only-cache'; // Only use cached data

export const runtime = 'nodejs'; // Use Node.js runtime
// export const runtime = 'edge'; // Use Edge runtime

export const metadata: Metadata = {
  title: "Features - Next AP",
  description: "Explore Next.js 15 features and capabilities",
};

// Simulate fetching data with new async request APIs
async function getServerInfo() {
  const headersList = await headers();
  
  return {
    userAgent: headersList.get('user-agent') || 'unknown',
    host: headersList.get('host') || 'unknown',
    timestamp: new Date().toISOString(),
    nodeVersion: process.version,
    nextVersion: '15.0.1',
  };
}

export default async function FeaturesPage() {
  const serverInfo = await getServerInfo();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-6xl mx-auto py-16 px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Next.js 15 Features
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            This project demonstrates the latest features and improvements in Next.js 15
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Async Request APIs */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">🔄</div>
            <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              Async Request APIs
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Next.js 15 introduces async versions of headers(), cookies(), and searchParams 
              for improved handling of request data.
            </p>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded p-4 text-sm font-mono">
              <pre className="text-zinc-900 dark:text-zinc-100 overflow-x-auto">
{`const headers = await headers();
const cookies = await cookies();
// In page: searchParams prop is now Promise`}
              </pre>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Better async/await support
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Improved type safety
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Cleaner code patterns
              </li>
            </ul>
          </div>

          {/* Caching Behavior */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">💾</div>
            <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              Updated Caching
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Caching is now disabled by default, giving you more control over data freshness 
              and allowing opt-in caching per route.
            </p>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded p-4 text-sm font-mono">
              <pre className="text-zinc-900 dark:text-zinc-100 overflow-x-auto">
{`export const revalidate = 60;
export const dynamic = 'force-static';
export const fetchCache = 'default-cache';`}
              </pre>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                More predictable behavior
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Per-route configuration
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Easier debugging
              </li>
            </ul>
          </div>

          {/* Enhanced Forms */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              Enhanced Forms
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Better form handling with prefetching, improved client-side navigation, 
              and progressive enhancements.
            </p>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded p-4 text-sm font-mono">
              <pre className="text-zinc-900 dark:text-zinc-100 overflow-x-auto">
{`const [state, formAction] = useFormState(
  submitAction, 
  initialState
);`}
              </pre>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Progressive enhancement
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Better loading states
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Built-in validation
              </li>
            </ul>
          </div>

          {/* Server Actions */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              Improved Server Actions
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Enhanced server actions with better security, performance optimizations, 
              and simpler implementation patterns.
            </p>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded p-4 text-sm font-mono">
              <pre className="text-zinc-900 dark:text-zinc-100 overflow-x-auto">
{`'use server'

export async function submitForm(data) {
  // Server-side processing
  await saveToDatabase(data);
  revalidatePath('/contact');
}`}
              </pre>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Enhanced security
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Better error handling
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Improved performance
              </li>
            </ul>
          </div>

          {/* Turbopack */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              Turbopack Performance
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Major performance improvements with faster server startup, hot module 
              replacement, and route compilation.
            </p>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded p-4 text-sm font-mono">
              <pre className="text-zinc-900 dark:text-zinc-100 overflow-x-auto">
{`# Enable Turbopack in development
next dev --turbo

# Faster builds and hot reload`}
              </pre>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Up to 700x faster updates
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Faster cold starts
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Optimized for scale
              </li>
            </ul>
          </div>

          {/* Self-Hosting */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">🏠</div>
            <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              Self-Hosting Options
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Enhanced self-hosting capabilities with better Docker support and 
              standalone output for easier deployment.
            </p>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded p-4 text-sm font-mono">
              <pre className="text-zinc-900 dark:text-zinc-100 overflow-x-auto">
{`// next.config.ts
export default {
  output: 'standalone',
  // Optimized for Docker
}`}
              </pre>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Docker-optimized builds
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Smaller bundle sizes
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Better performance
              </li>
            </ul>
          </div>

          {/* Instrumentation */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              Instrumentation Support
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              New instrumentation.ts file for monitoring, debugging, and performance 
              tracking across your application.
            </p>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded p-4 text-sm font-mono">
              <pre className="text-zinc-900 dark:text-zinc-100 overflow-x-auto">
{`// instrumentation.ts
export async function register() {
  // Setup monitoring
  await initSentry();
  await initOpenTelemetry();
}`}
              </pre>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Better observability
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Error tracking
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Performance monitoring
              </li>
            </ul>
          </div>

          {/* TypeScript Config */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <div className="text-4xl mb-4">📘</div>
            <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              TypeScript Support
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Full TypeScript support for next.config with type checking and 
              autocomplete for all configuration options.
            </p>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded p-4 text-sm font-mono">
              <pre className="text-zinc-900 dark:text-zinc-100 overflow-x-auto">
{`import type { NextConfig } from 'next';

const config: NextConfig = {
  // Fully typed configuration
};`}
              </pre>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Full type safety
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Better IDE support
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Catch errors early
              </li>
            </ul>
          </div>
        </div>

        {/* Server Info Section */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">Live Server Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Request Details</h3>
              <div className="bg-white/10 rounded p-4 text-sm font-mono">
                <p className="mb-2"><strong>Timestamp:</strong> {serverInfo.timestamp}</p>
                <p className="mb-2"><strong>Host:</strong> {serverInfo.host}</p>
                <p className="truncate"><strong>User Agent:</strong> {serverInfo.userAgent}</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Environment</h3>
              <div className="bg-white/10 rounded p-4 text-sm font-mono">
                <p className="mb-2"><strong>Node Version:</strong> {serverInfo.nodeVersion}</p>
                <p className="mb-2"><strong>Next.js:</strong> {serverInfo.nextVersion}</p>
                <p><strong>Runtime:</strong> {runtime}</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm opacity-90">
            This data is fetched on every request using the async headers() API with caching disabled.
          </p>
        </div>

        {/* Try Features */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            Experience These Features
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
            All these Next.js 15 features are implemented throughout this application. 
            Check out the contact form for server actions and enhanced forms!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Try the Contact Form
            </a>
            <a
              href="/blog"
              className="border border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Browse the Blog
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}