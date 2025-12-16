import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Next AP",
  description: "Learn more about our company and mission",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="max-w-4xl mx-auto py-16 px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            About Us
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            We're passionate about creating innovative solutions and delivering exceptional experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Our Mission
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6">
              We strive to build cutting-edge applications that solve real-world problems 
              and make a positive impact on people's lives. Our team is dedicated to 
              delivering high-quality solutions using the latest technologies.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400">
              Founded with a vision to transform digital experiences, we combine 
              creativity with technical expertise to bring your ideas to life.
            </p>
          </div>
          
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              What We Offer
            </h3>
            <ul className="space-y-3 text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Modern Web Development
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Mobile App Solutions
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Cloud Infrastructure
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                Technical Consulting
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-8">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                Innovation
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                We embrace new technologies and creative approaches to solve complex challenges.
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                Quality
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                We maintain the highest standards in everything we deliver to our clients.
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                Collaboration
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                We work closely with our clients to understand and exceed their expectations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}