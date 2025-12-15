import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

// Sample project data (in a real app, this would come from a CMS or database)
const projects = {
  "ecommerce-platform": {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    category: "Web Development",
    description: "A comprehensive e-commerce solution built for a growing retail business",
    longDescription: `
      We developed a modern, scalable e-commerce platform that handles everything from product catalog management to order fulfillment. The platform features a responsive design, real-time inventory tracking, secure payment processing, and a comprehensive admin dashboard.

      The client needed a solution that could handle high traffic volumes during peak shopping seasons while maintaining excellent performance and user experience. Our solution delivered a 40% increase in conversion rates and a 60% reduction in page load times compared to their previous platform.
    `,
    image: "🛒",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Redis", "AWS", "Docker"],
    features: [
      "Real-time inventory management",
      "Secure payment processing with Stripe",
      "Advanced product search and filtering",
      "Customer account management",
      "Order tracking and notifications",
      "Admin dashboard with analytics",
      "Mobile-responsive design",
      "SEO optimization"
    ],
    challenges: [
      "Handling high traffic volumes during sales events",
      "Integrating with legacy inventory systems",
      "Ensuring PCI compliance for payment processing",
      "Optimizing performance for mobile users"
    ],
    solutions: [
      "Implemented Redis caching for improved performance",
      "Built robust API integrations with error handling",
      "Used Next.js Image optimization for faster loading",
      "Deployed on AWS with auto-scaling capabilities"
    ],
    results: [
      "40% increase in conversion rates",
      "60% reduction in page load times",
      "99.9% uptime during peak shopping seasons",
      "50% reduction in customer support tickets"
    ],
    status: "Completed",
    year: "2024",
    duration: "4 months",
    teamSize: "5 developers",
    client: "Retail Plus Inc.",
    websiteUrl: "https://example.com",
    githubUrl: "https://github.com/example/ecommerce"
  },
  "mobile-banking-app": {
    id: "mobile-banking-app",
    title: "Mobile Banking App",
    category: "Mobile Development",
    description: "Secure mobile banking application with modern UX and advanced security features",
    longDescription: `
      We created a comprehensive mobile banking application that prioritizes security while delivering an intuitive user experience. The app includes features like biometric authentication, real-time transaction notifications, budgeting tools, and seamless money transfers.

      Security was paramount for this project, requiring implementation of multiple layers of protection including end-to-end encryption, biometric authentication, and fraud detection algorithms. The app successfully passed rigorous security audits and compliance requirements.
    `,
    image: "💳",
    technologies: ["React Native", "Node.js", "MongoDB", "JWT", "AWS", "Firebase", "Plaid API"],
    features: [
      "Biometric authentication (fingerprint/face ID)",
      "Real-time transaction notifications",
      "Account balance and transaction history",
      "Money transfers and bill payments",
      "Budgeting and spending insights",
      "ATM and branch locator",
      "Customer support chat",
      "Offline account access"
    ],
    challenges: [
      "Meeting strict financial industry security requirements",
      "Ensuring seamless performance across iOS and Android",
      "Integrating with legacy banking systems",
      "Implementing real-time fraud detection"
    ],
    solutions: [
      "Implemented end-to-end encryption for all transactions",
      "Used React Native for consistent cross-platform experience",
      "Built secure APIs with proper authentication and authorization",
      "Integrated machine learning for fraud detection"
    ],
    results: [
      "200,000+ active users within 6 months",
      "4.8/5 app store rating",
      "Zero security incidents since launch",
      "30% reduction in customer service calls"
    ],
    status: "Completed",
    year: "2024",
    duration: "8 months",
    teamSize: "8 developers",
    client: "Community Bank",
    websiteUrl: null,
    githubUrl: null
  }
  // Add more projects as needed...
};

export async function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = projects[params.slug as keyof typeof projects];
  
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} - Portfolio`,
    description: project.description,
  };
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = projects[params.slug as keyof typeof projects];

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-6xl mx-auto py-16 px-6">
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
              <Link href="/portfolio" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
                Portfolio
              </Link>
            </li>
            <span className="text-zinc-400 dark:text-zinc-600 mx-2">/</span>
            <li className="text-zinc-900 dark:text-zinc-100 font-medium">
              {project.title}
            </li>
          </ol>
        </nav>

        {/* Project Header */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm overflow-hidden mb-8">
          <div className="md:flex">
            <div className="md:w-1/3">
              <div className="h-64 md:h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-8xl">{project.image}</span>
              </div>
            </div>
            <div className="md:w-2/3 p-8">
              <div className="flex items-center mb-4">
                <span className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-sm font-medium px-3 py-1 rounded-full mr-4">
                  {project.category}
                </span>
                <span className={`px-2 py-1 text-sm font-medium rounded-full ${
                  project.status === "Completed" 
                    ? "bg-green-100 text-green-800" 
                    : "bg-yellow-100 text-yellow-800"
                }`}>
                  {project.status}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
                {project.title}
              </h1>
              
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                {project.description}
              </p>

              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Project Details</h3>
                  <ul className="space-y-1 text-zinc-600 dark:text-zinc-400">
                    <li><strong>Client:</strong> {project.client}</li>
                    <li><strong>Year:</strong> {project.year}</li>
                    <li><strong>Duration:</strong> {project.duration}</li>
                    <li><strong>Team Size:</strong> {project.teamSize}</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Links</h3>
                  <div className="space-y-2">
                    {project.websiteUrl && (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200 mr-3"
                      >
                        View Website
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block border border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                      >
                        View Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Overview */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
                Project Overview
              </h2>
              <div className="prose prose-zinc dark:prose-invert max-w-none">
                {project.longDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-zinc-600 dark:text-zinc-400 mb-4">
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>

            {/* Challenges & Solutions */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                  Challenges
                </h3>
                <ul className="space-y-2">
                  {project.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-zinc-600 dark:text-zinc-400 text-sm">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                  Solutions
                </h3>
                <ul className="space-y-2">
                  {project.solutions.map((solution, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-zinc-600 dark:text-zinc-400 text-sm">{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Results */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
                Results & Impact
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {project.results.map((result, index) => (
                  <div key={index} className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-zinc-900 dark:text-zinc-100 font-medium">{result}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Technologies */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-sm px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                Key Features
              </h3>
              <ul className="space-y-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-zinc-600 dark:text-zinc-400 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact CTA */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                Interested in Similar Project?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                Let's discuss how we can help you achieve similar results.
              </p>
              <Link
                href="/contact"
                className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between">
          <Link
            href="/portfolio"
            className="flex items-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-200"
          >
            ← Back to Portfolio
          </Link>
          <Link
            href="/contact"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </div>
  );
}