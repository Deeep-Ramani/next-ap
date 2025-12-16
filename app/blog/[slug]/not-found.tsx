export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-8">📄</div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
          Blog Post Not Found
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
          The blog post you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/blog"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Browse All Posts
          </a>
          <a
            href="/"
            className="border border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
}