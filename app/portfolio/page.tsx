import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio - Next AP",
  description: "Explore our portfolio of successful projects and case studies",
};

// Sample portfolio projects
const projects = [
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    category: "Web Development",
    description: "A modern e-commerce platform built with Next.js, featuring real-time inventory, payment processing, and admin dashboard.",
    image: "🛒",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    status: "Completed",
    year: "2024"
  },
  {
    id: "mobile-banking-app",
    title: "Mobile Banking App",
    category: "Mobile Development", 
    description: "Secure mobile banking application with biometric authentication, transaction history, and real-time notifications.",
    image: "💳",
    technologies: ["React Native", "Node.js", "MongoDB", "JWT"],
    status: "Completed",
    year: "2024"
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    category: "Data Visualization",
    description: "Real-time analytics dashboard for business intelligence with interactive charts and reporting features.",
    image: "📊",
    technologies: ["React", "D3.js", "Python", "FastAPI"],
    status: "Completed",
    year: "2023"
  },
  {
    id: "social-media-platform",
    title: "Social Media Platform",
    category: "Full Stack",
    description: "A social networking platform with real-time messaging, content sharing, and community features.",
    image: "📱",
    technologies: ["Next.js", "Socket.io", "Redis", "AWS"],
    status: "In Progress",
    year: "2024"
  },
  {
    id: "learning-management-system",
    title: "Learning Management System",
    category: "Education Tech",
    description: "Comprehensive LMS with course creation, progress tracking, and interactive learning tools.",
    image: "🎓",
    technologies: ["Vue.js", "Django", "PostgreSQL", "Docker"],
    status: "Completed",
    year: "2023"
  },
  {
    id: "healthcare-portal",
    title: "Healthcare Portal",
    category: "Healthcare",
    description: "Patient management system with appointment scheduling, medical records, and telemedicine features.",
    image: "🏥",
    technologies: ["Angular", "Spring Boot", "MySQL", "WebRTC"],
    status: "Completed",
    year: "2023"
  }
];

const categories = ["All", "Web Development", "Mobile Development", "Data Visualization", "Full Stack", "Education Tech", "Healthcare"];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-6xl mx-auto py-16 px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Our Portfolio
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            Discover our successful projects and the innovative solutions we've delivered for clients across various industries.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                category === "All"
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link 
              key={project.id}
              href={`/portfolio/${project.id}`}
              className="group"
            >
              <article className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-all duration-200 h-full">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-200">
                    {project.image}
                  </span>
                  <div className="absolute top-4 right-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      project.status === "Completed" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {project.category}
                    </span>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400">
                      {project.year}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {project.title}
                  </h3>
                  
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-xs px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs text-zinc-500 dark:text-zinc-400 px-2 py-1">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-zinc-600 dark:text-zinc-400">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">30+</div>
              <div className="text-zinc-600 dark:text-zinc-400">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">5</div>
              <div className="text-zinc-600 dark:text-zinc-400">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-zinc-600 dark:text-zinc-400">Technologies</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
            Let's discuss your ideas and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Start a Project
            </Link>
            <Link
              href="/services"
              className="border border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Our Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}