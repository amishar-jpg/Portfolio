"use client";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 animate-fadeInUp">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
              Hi, I'm{" "}
              <span className="gradient-text text-glow">Amisha Ranjan</span>
            </h1>
            <div className="flex flex-wrap justify-center gap-3 text-lg sm:text-xl">
              <span className="px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full text-yellow-400">
                Data Analytics
              </span>
              <span className="px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full text-yellow-400">
                Machine Learning
              </span>
              <span className="px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full text-yellow-400">
                Full-Stack (Next.js)
              </span>
            </div>
          </div>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Civil Engineering undergraduate at{" "}
            <span className="text-yellow-400 font-semibold">IIT Roorkee</span>{" "}
            with hands-on experience in analytics, ML models, dashboards, and
            modern web development.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/projects"
              className="group px-8 py-4 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-yellow-400/50"
            >
              View Projects
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-yellow-400 text-yellow-400 font-semibold rounded-lg hover:bg-yellow-400 hover:text-black transform hover:scale-105 transition-all duration-300"
            >
              Get In Touch
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse-slow">
          <svg
            className="w-6 h-6 text-yellow-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Skills Section */}
      <section className="space-y-8">
        <h2 className="text-4xl font-bold text-center">
          <span className="gradient-text">Skills & Expertise</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group p-6 bg-gradient-to-br from-yellow-400/10 to-transparent border border-yellow-400/20 rounded-xl hover:border-yellow-400/50 transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-400/30 transition-colors">
              <svg
                className="w-8 h-8 text-yellow-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">
              Data Analytics
            </h3>
            <p className="text-gray-400">
              Power BI, Excel, SQL, Python for data visualization and insights
            </p>
          </div>

          <div className="group p-6 bg-gradient-to-br from-yellow-400/10 to-transparent border border-yellow-400/20 rounded-xl hover:border-yellow-400/50 transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-400/30 transition-colors">
              <svg
                className="w-8 h-8 text-yellow-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">
              Machine Learning
            </h3>
            <p className="text-gray-400">
              XGBoost, Random Forest, SMOTE, SHAP explainability
            </p>
          </div>

          <div className="group p-6 bg-gradient-to-br from-yellow-400/10 to-transparent border border-yellow-400/20 rounded-xl hover:border-yellow-400/50 transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-400/30 transition-colors">
              <svg
                className="w-8 h-8 text-yellow-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-yellow-400 mb-2">
              Full-Stack Dev
            </h3>
            <p className="text-gray-400">
              Next.js, Django, Three.js, React, TypeScript
            </p>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">
            <span className="gradient-text">Featured Work</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore some of my recent projects in data analytics, machine
            learning, and web development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group relative overflow-hidden rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
            <div className="relative h-64">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                alt="Data Analytics"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                Revenue Analytics
              </h3>
              <p className="text-gray-300 text-sm">
                Power BI dashboard with ₹1.69B+ insights
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-xl border border-yellow-400/20 hover:border-yellow-400/50 transition-all duration-300">
            <div className="relative h-64">
              <Image
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80"
                alt="Machine Learning"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                ML Models
              </h3>
              <p className="text-gray-300 text-sm">
                Credit risk & bankruptcy prediction
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/projects"
            className="inline-block px-8 py-3 border-2 border-yellow-400 text-yellow-400 font-semibold rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-300"
          >
            View All Projects
          </Link>
        </div>
      </section>
    </div>
  );
}
