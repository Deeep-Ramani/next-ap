import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog - Next AP",
  description: "Read our latest articles and insights",
};

// Sample blog posts data
const blogPosts = [
  {
    id: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 15",
    excerpt: "Learn how to build modern web applications with the latest features in Next.js 15, including the App Router and Server Components.",
    author: "John Smith",
    date: "2024-11-10",
    category: "Development",
    readTime: "8 min read",
    image: "/api/placeholder/400/250"
  },
  {
    id: "tailwind-css-best-practices",
    title: "Tailwind CSS Best Practices",
    excerpt: "Discover the best practices for using Tailwind CSS in your projects, from utility organization to custom component creation.",
    author: "Sarah Johnson",
    date: "2024-11-08",
    category: "Design",
    readTime: "6 min read",
    image: "/api/placeholder/400/250"
  },
  {
    id: "typescript-tips-and-tricks",
    title: "TypeScript Tips and Tricks",
    excerpt: "Advanced TypeScript techniques that will make your code more robust and maintainable.",
    author: "Mike Chen",
    date: "2024-11-05",
    category: "Development",
    readTime: "10 min read",
    image: "/api/placeholder/400/250"
  },
  {
    id: "deploying-to-vercel",
    title: "Deploying Your Next.js App to Vercel",
    excerpt: "A complete guide to deploying your Next.js applications to Vercel with automatic deployments and environment variables.",
    author: "Emily Davis",
    date: "2024-11-03",
    category: "DevOps",
    readTime: "7 min read",
    image: "/api/placeholder/400/250"
  },
  {
    id: "react-performance-optimization",
    title: "React Performance Optimization",
    excerpt: "Learn how to optimize your React applications for better performance using memoization, lazy loading, and other techniques.",
    author: "Alex Rodriguez",
    date: "2024-11-01",
    category: "Performance",
    readTime: "12 min read",
    image: "/api/placeholder/400/250"
  },
  {
    id: "building-responsive-layouts",
    title: "Building Responsive Layouts",
    excerpt: "Master the art of creating responsive web layouts that work perfectly across all devices and screen sizes.",
    author: "Lisa Wong",
    date: "2024-10-28",
    category: "Design",
    readTime: "9 min read",
    image: "/api/placeholder/400/250"
  }
];

const categories = ["All", "Development", "Design", "DevOps", "Performance"];

interface BlogPageProps {
  readonly searchParams: Promise<{ category?: string; search?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const selectedCategory = params.category || "All";
  const searchQuery = params.search || "";

  // Filter posts based on category and search
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-6xl mx-auto py-16 px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Our Blog
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Stay updated with the latest trends, tutorials, and insights in web development.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/blog?category=${category}`}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                category === selectedCategory
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
              }`}
            >
              {category}
            </Link>
          ))}
        </div>

        {/* Search Results Info */}
        {(searchQuery || selectedCategory !== "All") && (
          <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-zinc-900 dark:text-zinc-100">
              {filteredPosts.length > 0 ? (
                <>Found {filteredPosts.length} post{filteredPosts.length === 1 ? '' : 's'}</>
              ) : (
                <>No posts found</>
              )}
              {searchQuery && <> matching "{searchQuery}"</>}
              {selectedCategory !== "All" && <> in {selectedCategory}</>}
            </p>
          </div>
        )}

        {/* Featured Post */}
        <div className="mb-16">
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <div className="h-64 md:h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-6xl">📝</span>
                </div>
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-medium px-2.5 py-0.5 rounded-full mr-3">
                    Featured
                  </span>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    {blogPosts[0].category} • {blogPosts[0].readTime}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">
                  {blogPosts[0].title}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-zinc-300 dark:bg-zinc-600 rounded-full mr-3"></div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                        {blogPosts[0].author}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {new Date(blogPosts[0].date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${blogPosts[0].id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post) => (
            <article key={post.id} className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
              <div className="h-48 bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-800 flex items-center justify-center">
                <span className="text-4xl">📄</span>
              </div>
              
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <span className="bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 text-xs font-medium px-2.5 py-0.5 rounded-full mr-3">
                    {post.category}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {post.readTime}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-zinc-300 dark:bg-zinc-600 rounded-full mr-2"></div>
                    <div>
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-50">
                        {post.author}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {new Date(post.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
            Load More Posts
          </button>
        </div>
      </div>
    </div>
  );
}