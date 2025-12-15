import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services - Next AP",
  description: "Discover our comprehensive range of development services",
};

export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      description: "Modern, responsive websites built with the latest technologies",
      features: ["React & Next.js", "TypeScript", "Tailwind CSS", "Performance Optimization"],
      icon: "🌐"
    },
    {
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications",
      features: ["React Native", "iOS & Android", "App Store Deployment", "Push Notifications"],
      icon: "📱"
    },
    {
      title: "Backend Development",
      description: "Scalable server-side solutions and APIs",
      features: ["Node.js", "Database Design", "API Development", "Cloud Integration"],
      icon: "⚙️"
    },
    {
      title: "Cloud Solutions",
      description: "Reliable cloud infrastructure and deployment",
      features: ["AWS & Vercel", "Docker", "CI/CD Pipelines", "Monitoring & Analytics"],
      icon: "☁️"
    },
    {
      title: "UI/UX Design",
      description: "User-centered design for optimal experiences",
      features: ["Figma Prototypes", "User Research", "Design Systems", "Accessibility"],
      icon: "🎨"
    },
    {
      title: "Consulting",
      description: "Technical guidance and strategic planning",
      features: ["Architecture Review", "Technology Strategy", "Performance Audit", "Team Training"],
      icon: "💡"
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-6xl mx-auto py-16 px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            We offer comprehensive development services to help you build, deploy, 
            and scale your digital products with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                {service.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg p-12 shadow-sm">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 text-center mb-12">
            Our Process
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">1</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Discovery
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                We understand your goals, requirements, and target audience.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">2</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Planning
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                We create a detailed roadmap and technical architecture.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">3</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Development
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                We build your solution using best practices and modern tools.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">4</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Launch
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                We deploy, test, and provide ongoing support for your project.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and see how we can help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Start a Project
            </a>
            <a
              href="/about"
              className="border border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}