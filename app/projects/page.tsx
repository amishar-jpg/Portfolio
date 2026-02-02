"use client";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "Revenue Leakage Analytics",
    desc: "Power BI dashboard analyzing ₹1.69B+ hotel revenue and pricing insights. Built comprehensive reports with interactive visualizations for business stakeholders to identify revenue opportunities and optimize pricing strategies.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Power BI", "Data Analytics", "SQL", "Excel"],
  },
  {
    title: "Credit Risk Assessment",
    desc: "XGBoost model with F1-score 0.88 and SHAP explainability. Developed machine learning pipeline for predicting credit default risk with interpretable AI techniques for financial decision-making.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["XGBoost", "Python", "SHAP", "Machine Learning"],
  },
  {
    title: "ML Bankruptcy Prediction",
    desc: "Random Forest with improved minority class recall using SMOTE. Implemented advanced techniques to handle imbalanced datasets and improve prediction accuracy for early bankruptcy detection.",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    tags: ["Random Forest", "SMOTE", "Python", "Scikit-learn"],
  },
  {
    title: "3D Geospatial Platform",
    desc: "Full-stack Django + Three.js real-time visualization system. Built interactive 3D mapping platform with real-time data rendering for geospatial analysis and visualization.",
    image:
      "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&q=80",
    tags: ["Django", "Three.js", "WebGL", "PostgreSQL"],
  },
];

export default function Projects() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 animate-fadeInUp">
        <h1 className="text-5xl font-bold gradient-text">Projects</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          A showcase of my work in data analytics, machine learning, and
          full-stack development
        </p>
      </div>

      {/* Filter/Category Section */}
      <div className="flex flex-wrap justify-center gap-3">
        {["All", "Data Analytics", "Machine Learning", "Full-Stack"].map(
          (category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                category === "All"
                  ? "bg-yellow-400 text-black"
                  : "bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/20"
              }`}
            >
              {category}
            </button>
          ),
        )}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>

      {/* CTA Section */}
      <div className="text-center pt-8">
        <div className="p-8 bg-gradient-to-r from-yellow-400/10 to-transparent border border-yellow-400/20 rounded-xl">
          <h2 className="text-2xl font-bold text-yellow-400 mb-3">
            Interested in collaborating?
          </h2>
          <p className="text-gray-400 mb-6">
            Let's work together on your next project
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-yellow-400/50"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
}
