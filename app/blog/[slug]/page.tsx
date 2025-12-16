import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

// Sample blog posts data (in a real app, this would come from a CMS or database)
const blogPosts = {
  "getting-started-with-nextjs": {
    id: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 15",
    content: `
      <p>Next.js 15 brings exciting new features and improvements that make building React applications even more powerful and developer-friendly. In this comprehensive guide, we'll explore the key features and learn how to get started.</p>
      
      <h2>What's New in Next.js 15</h2>
      <p>Next.js 15 introduces several groundbreaking features:</p>
      <ul>
        <li><strong>App Router Stabilization</strong> - The App Router is now the recommended approach for new projects</li>
        <li><strong>Server Components by Default</strong> - Improved performance with React Server Components</li>
        <li><strong>Enhanced Streaming</strong> - Better loading states and progressive enhancement</li>
        <li><strong>Improved Developer Experience</strong> - Better error messages and debugging tools</li>
      </ul>

      <h2>Setting Up Your First Next.js 15 Project</h2>
      <p>Getting started with Next.js 15 is easier than ever. Follow these steps:</p>
      
      <pre><code>npx create-next-app@latest my-app
cd my-app
npm run dev</code></pre>

      <p>This will create a new Next.js project with all the latest features enabled by default.</p>

      <h2>Understanding the App Router</h2>
      <p>The App Router is built on React's latest features and provides a more intuitive file-based routing system. Here's how it works:</p>
      
      <ul>
        <li><code>app/page.tsx</code> - Your home page</li>
        <li><code>app/about/page.tsx</code> - About page</li>
        <li><code>app/blog/[slug]/page.tsx</code> - Dynamic blog post pages</li>
      </ul>

      <h2>Server Components vs Client Components</h2>
      <p>One of the most important concepts in Next.js 15 is understanding when to use Server Components vs Client Components:</p>
      
      <h3>Server Components (Default)</h3>
      <ul>
        <li>Render on the server</li>
        <li>Can access databases and APIs directly</li>
        <li>Smaller bundle sizes</li>
        <li>Better SEO and initial load performance</li>
      </ul>

      <h3>Client Components</h3>
      <ul>
        <li>Render in the browser</li>
        <li>Can use hooks and event handlers</li>
        <li>Interactive functionality</li>
        <li>Need "use client" directive</li>
      </ul>

      <h2>Best Practices</h2>
      <p>Here are some best practices when working with Next.js 15:</p>
      
      <ol>
        <li><strong>Use Server Components by default</strong> - Only use Client Components when you need interactivity</li>
        <li><strong>Leverage the built-in optimizations</strong> - Next.js automatically optimizes images, fonts, and scripts</li>
        <li><strong>Implement proper loading states</strong> - Use loading.tsx files for better UX</li>
        <li><strong>Handle errors gracefully</strong> - Create error.tsx files for error boundaries</li>
      </ol>

      <h2>Conclusion</h2>
      <p>Next.js 15 represents a significant step forward in React development, offering improved performance, better developer experience, and powerful new features. By following the patterns and best practices outlined in this guide, you'll be well on your way to building amazing web applications.</p>

      <p>Ready to dive deeper? Check out the <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer">official Next.js documentation</a> for more advanced topics and examples.</p>
    `,
    author: "John Smith",
    date: "2024-11-10",
    category: "Development",
    readTime: "8 min read",
    excerpt: "Learn how to build modern web applications with the latest features in Next.js 15, including the App Router and Server Components.",
  },
  "tailwind-css-best-practices": {
    id: "tailwind-css-best-practices",
    title: "Tailwind CSS Best Practices",
    content: `
      <p>Tailwind CSS has revolutionized how we write CSS by providing a utility-first approach. However, to get the most out of Tailwind, it's important to follow best practices that keep your code maintainable and scalable.</p>

      <h2>Organization and Structure</h2>
      <p>One of the biggest challenges with utility-first CSS is keeping your markup clean and organized. Here are some strategies:</p>

      <h3>1. Use Component Extraction</h3>
      <p>Instead of repeating long utility strings, extract common patterns into components:</p>

      <pre><code>// Instead of repeating this everywhere:
&lt;button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"&gt;
  Click me
&lt;/button&gt;

// Create a reusable component:
function Button({ children, variant = 'primary' }) {
  const baseClasses = "font-bold py-2 px-4 rounded transition-colors";
  const variants = {
    primary: "bg-blue-500 hover:bg-blue-700 text-white",
    secondary: "bg-gray-500 hover:bg-gray-700 text-white"
  };
  
  return (
    &lt;button className={\`\${baseClasses} \${variants[variant]}\`}&gt;
      {children}
    &lt;/button&gt;
  );
}</code></pre>

      <h2>Responsive Design Patterns</h2>
      <p>Tailwind makes responsive design straightforward with its mobile-first approach:</p>

      <pre><code>&lt;div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"&gt;
  &lt;!-- Cards go here --&gt;
&lt;/div&gt;</code></pre>

      <h2>Dark Mode Implementation</h2>
      <p>Tailwind's dark mode utilities make theming simple:</p>

      <pre><code>&lt;div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"&gt;
  Content that adapts to dark mode
&lt;/div&gt;</code></pre>

      <h2>Custom Configuration</h2>
      <p>Extend Tailwind's default configuration to match your design system:</p>

      <pre><code>// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-blue': '#1e40af',
        'brand-gray': '#6b7280'
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif']
      }
    }
  }
}</code></pre>

      <h2>Performance Optimization</h2>
      <p>Keep your CSS bundle size small with these techniques:</p>

      <ul>
        <li><strong>Purge unused styles</strong> - Configure the purge option properly</li>
        <li><strong>Use JIT mode</strong> - Just-in-time compilation for faster builds</li>
        <li><strong>Avoid arbitrary values</strong> - Stick to the design system when possible</li>
      </ul>

      <h2>Conclusion</h2>
      <p>By following these best practices, you'll be able to build maintainable, scalable applications with Tailwind CSS while keeping your code clean and your bundle sizes optimized.</p>
    `,
    author: "Sarah Johnson",
    date: "2024-11-08",
    category: "Design",
    readTime: "6 min read",
    excerpt: "Discover the best practices for using Tailwind CSS in your projects, from utility organization to custom component creation.",
  },
  // Add more blog posts as needed...
};

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts[params.slug as keyof typeof blogPosts];
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} - Next AP Blog`,
    description: post.excerpt,
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-4xl mx-auto py-16 px-6">
        {/* Breadcrumbs */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link href="/" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
                Home
              </Link>
            </li>
            <span className="text-zinc-400 dark:text-zinc-600 mx-2">/</span>
            <li>
              <Link href="/blog" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
                Blog
              </Link>
            </li>
            <span className="text-zinc-400 dark:text-zinc-600 mx-2">/</span>
            <li className="text-zinc-900 dark:text-zinc-100 font-medium">
              {post.title}
            </li>
          </ol>
        </nav>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center mb-4">
            <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-sm font-medium px-3 py-1 rounded-full mr-4">
              {post.category}
            </span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {post.readTime}
            </span>
          </div>
          
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            {post.title}
          </h1>
          
          <div className="flex items-center">
            <div className="w-10 h-10 bg-zinc-300 dark:bg-zinc-600 rounded-full mr-4"></div>
            <div>
              <p className="font-medium text-zinc-900 dark:text-zinc-50">
                {post.author}
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </header>

        {/* Article Content */}
        <article className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
          <div 
            className="prose prose-zinc dark:prose-invert max-w-none prose-headings:text-zinc-900 dark:prose-headings:text-zinc-50 prose-p:text-zinc-600 dark:prose-p:text-zinc-400 prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-code:text-zinc-900 dark:prose-code:text-zinc-100 prose-pre:bg-zinc-100 dark:prose-pre:bg-zinc-800"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {/* Article Footer */}
        <footer className="mt-12">
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  Share this article
                </h3>
                <div className="flex space-x-4">
                  <button className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400">
                    Twitter
                  </button>
                  <button className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400">
                    LinkedIn
                  </button>
                  <button className="text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400">
                    Copy Link
                  </button>
                </div>
              </div>
              <Link
                href="/blog"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              >
                ← Back to Blog
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}