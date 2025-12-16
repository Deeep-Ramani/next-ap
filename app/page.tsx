import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
              Modern Web
              <span className="block text-blue-600">Development</span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto mb-8">
              We build exceptional web applications using cutting-edge technologies like Next.js, React, and TypeScript. 
              Transform your ideas into powerful digital experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="border border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-medium py-4 px-8 rounded-lg transition-colors duration-200 text-lg"
              >
                View Our Work
              </Link>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full opacity-50"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-100 dark:bg-purple-900 rounded-full opacity-30"></div>
          <div className="absolute top-1/2 right-20 w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full opacity-40"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              Why Choose Next AP?
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              We combine technical expertise with creative vision to deliver solutions that drive results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                Lightning Fast
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Optimized performance with Next.js Server Components, caching strategies, and modern build tools.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                Secure & Reliable
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Built with security best practices, proper authentication, and robust error handling.
              </p>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                Mobile First
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Responsive designs that work perfectly on all devices and screen sizes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              From concept to deployment, we provide comprehensive web development solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 transition-colors duration-200">
              <div className="text-3xl mb-4">🌐</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Web Development
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                Modern web applications with React, Next.js, and TypeScript.
              </p>
            </div>

            <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 transition-colors duration-200">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Mobile Apps
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                Cross-platform mobile applications with React Native.
              </p>
            </div>

            <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 transition-colors duration-200">
              <div className="text-3xl mb-4">☁️</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Cloud Solutions
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                Scalable cloud infrastructure and deployment strategies.
              </p>
            </div>

            <div className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 transition-colors duration-200">
              <div className="text-3xl mb-4">💡</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Consulting
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                Technical guidance and strategic planning for your projects.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              Recent Projects
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
              Take a look at some of our recent work and success stories.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/portfolio/ecommerce-platform" className="group">
              <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-200">🛒</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    E-commerce Platform
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                    Modern e-commerce solution with real-time inventory and secure payments.
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/portfolio/mobile-banking-app" className="group">
              <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
                <div className="h-48 bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-200">💳</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    Mobile Banking App
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                    Secure banking application with biometric authentication and real-time features.
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="border border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create a solution that exceeds your expectations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-blue-600 hover:bg-blue-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Get Started Today
            </Link>
            <Link
              href="/about"
              className="border border-blue-400 text-white hover:bg-blue-700 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Learn About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
