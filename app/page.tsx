"use client";
import Link from "next/link";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { useState, useEffect } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const techStack = [
    { name: "HTML5", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
    { name: "Javascript", icon: "⚡" },
    { name: "Node.js", icon: "💚" },
    { name: "React", icon: "⚛️" },
    { name: "Git", icon: "📦" },
    { name: "Github", icon: "🐙" },
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-[#ff6b47]/5 rounded-full blur-3xl animate-pulse-slow"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-[#ff6b47]/5 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold animate-fadeInUp">
                  Hello
                  <span className="text-[#ff6b47] inline-block animate-pulse">
                    .
                  </span>
                </h1>
                <div
                  className="flex items-center gap-4 animate-fadeInUp"
                  style={{ animationDelay: "0.2s" }}
                >
                  <div className="h-1 w-0 bg-[#ff6b47] animate-[expandWidth_1s_ease-out_0.5s_forwards]"></div>
                  <h2 className="text-3xl sm:text-4xl font-light text-gray-300">
                    I'm Amisha
                  </h2>
                </div>
              </div>
              <div
                className="animate-fadeInUp"
                style={{ animationDelay: "0.4s" }}
              >
                <TypeAnimation
                  sequence={[
                    "Software Developer",
                    2000,
                    "Data Analyst",
                    2000,
                    "ML Engineer",
                    2000,
                    "Full-Stack Developer",
                    2000,
                  ]}
                  wrapper="h3"
                  speed={50}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text"
                  repeat={Infinity}
                />
              </div>
            </div>

            <div
              className={`flex flex-wrap gap-4 pt-4 transition-all duration-1000 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
            >
              <Link
                href="/projects"
                className="group px-8 py-4 bg-[#ff6b47] text-white font-semibold rounded-lg hover:bg-[#e55a38] transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-[#ff6b47]/50 hover:shadow-2xl"
              >
                Got a project?
                <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform duration-300">
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-[#ff6b47] text-[#ff6b47] font-semibold rounded-lg hover:bg-[#ff6b47] hover:text-white transform hover:scale-105 hover:-translate-y-1 transition-all duration-300"
              >
                My resume
              </Link>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div
            className={`flex justify-center lg:justify-end relative transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="relative w-[400px] h-[400px]">
              {/* Profile Image */}
              <Image
                src="/photo_2025-09-24_22-12-34.jpg"
                alt="Amisha Ranjan"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="absolute bottom-0 left-0 right-0 py-8 bg-gradient-to-t from-[#0a1420]/80 to-transparent">
          <div className="flex flex-wrap justify-center gap-8 items-center">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 group cursor-pointer transform transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-3xl group-hover:scale-125 transition-transform duration-300 animate-fadeInUp">
                  {tech.icon}
                </span>
                <span className="text-sm text-gray-400 group-hover:text-[#ff6b47] transition-colors duration-300">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="space-y-8 scroll-mt-20">
        <h2 className="text-4xl font-bold text-center animate-fadeInUp">
          <span className="gradient-text">Skills & Expertise</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            className="group p-6 bg-gradient-to-br from-[#ff6b47]/10 to-transparent border border-[#ff6b47]/20 rounded-xl hover:border-[#ff6b47]/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-[#ff6b47]/20 animate-fadeInUp"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="w-16 h-16 bg-[#ff6b47]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#ff6b47]/30 group-hover:rotate-6 transition-all duration-300">
              <svg
                className="w-8 h-8 text-[#ff6b47] group-hover:scale-110 transition-transform duration-300"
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
            <h3 className="text-xl font-semibold text-[#ff6b47] mb-2 group-hover:text-[#ff8566] transition-colors duration-300">
              Data Analytics
            </h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
              Power BI, Excel, SQL, Python for data visualization and insights
            </p>
          </div>

          <div
            className="group p-6 bg-gradient-to-br from-[#ff6b47]/10 to-transparent border border-[#ff6b47]/20 rounded-xl hover:border-[#ff6b47]/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-[#ff6b47]/20 animate-fadeInUp"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="w-16 h-16 bg-[#ff6b47]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#ff6b47]/30 group-hover:rotate-6 transition-all duration-300">
              <svg
                className="w-8 h-8 text-[#ff6b47] group-hover:scale-110 transition-transform duration-300"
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
            <h3 className="text-xl font-semibold text-[#ff6b47] mb-2 group-hover:text-[#ff8566] transition-colors duration-300">
              Machine Learning
            </h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
              XGBoost, Random Forest, SMOTE, SHAP explainability
            </p>
          </div>

          <div
            className="group p-6 bg-gradient-to-br from-[#ff6b47]/10 to-transparent border border-[#ff6b47]/20 rounded-xl hover:border-[#ff6b47]/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-[#ff6b47]/20 animate-fadeInUp"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="w-16 h-16 bg-[#ff6b47]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#ff6b47]/30 group-hover:rotate-6 transition-all duration-300">
              <svg
                className="w-8 h-8 text-[#ff6b47] group-hover:scale-110 transition-transform duration-300"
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
            <h3 className="text-xl font-semibold text-[#ff6b47] mb-2 group-hover:text-[#ff8566] transition-colors duration-300">
              Full-Stack Dev
            </h3>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
              Next.js, Django, Three.js, React, TypeScript
            </p>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="space-y-8 scroll-mt-20">
        <div className="text-center space-y-4 animate-fadeInUp">
          <h2 className="text-4xl font-bold">
            <span className="gradient-text">Featured Work</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore some of my recent projects in data analytics, machine
            learning, and web development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="group relative overflow-hidden rounded-xl border border-[#ff6b47]/20 hover:border-[#ff6b47]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#ff6b47]/30 animate-fadeInUp"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                alt="Data Analytics"
                fill
                className="object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1420] via-[#0a1420]/50 to-transparent group-hover:via-[#0a1420]/30 transition-all duration-500"></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-xl font-semibold text-[#ff6b47] mb-2 group-hover:text-[#ff8566] transition-colors duration-300">
                Revenue Analytics
              </h3>
              <p className="text-gray-300 text-sm group-hover:text-white transition-colors duration-300">
                Power BI dashboard with ₹1.69B+ insights
              </p>
            </div>
          </div>

          <div
            className="group relative overflow-hidden rounded-xl border border-[#ff6b47]/20 hover:border-[#ff6b47]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#ff6b47]/30 animate-fadeInUp"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80"
                alt="Machine Learning"
                fill
                className="object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1420] via-[#0a1420]/50 to-transparent group-hover:via-[#0a1420]/30 transition-all duration-500"></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-xl font-semibold text-[#ff6b47] mb-2 group-hover:text-[#ff8566] transition-colors duration-300">
                ML Models
              </h3>
              <p className="text-gray-300 text-sm group-hover:text-white transition-colors duration-300">
                Credit risk & bankruptcy prediction
              </p>
            </div>
          </div>
        </div>

        <div
          className="text-center animate-fadeInUp"
          style={{ animationDelay: "0.3s" }}
        >
          <Link
            href="/projects"
            className="inline-block px-8 py-3 border-2 border-[#ff6b47] text-[#ff6b47] font-semibold rounded-lg hover:bg-[#ff6b47] hover:text-white hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-[#ff6b47]/50"
          >
            View All Projects
            <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform duration-300">
              →
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
