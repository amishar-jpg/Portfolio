"use client";
import Image from "next/image";

export default function About() {
  return (
    <div className="space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 animate-fadeInUp">
        <h1 className="text-5xl font-bold gradient-text">About Me</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Passionate about transforming data into insights and building
          innovative solutions
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="relative h-[500px] rounded-xl overflow-hidden border border-yellow-400/20">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
              alt="Team collaboration"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-yellow-400">Who I Am</h2>
            <p className="text-gray-300 leading-relaxed">
              I am a{" "}
              <span className="text-yellow-400 font-semibold">
                B.Tech Civil Engineering
              </span>{" "}
              undergraduate at{" "}
              <span className="text-yellow-400 font-semibold">IIT Roorkee</span>{" "}
              with strong interests in data analytics, machine learning, and
              full-stack development.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I have worked on projects involving financial risk modeling,
              business intelligence dashboards, and geospatial visualization. My
              passion lies in leveraging technology to solve real-world problems
              and create impactful solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-yellow-400/10 border border-yellow-400/20 rounded-lg">
              <div className="text-3xl font-bold text-yellow-400">4+</div>
              <div className="text-sm text-gray-400">Projects Completed</div>
            </div>
            <div className="p-4 bg-yellow-400/10 border border-yellow-400/20 rounded-lg">
              <div className="text-3xl font-bold text-yellow-400">IIT</div>
              <div className="text-sm text-gray-400">Roorkee Student</div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-center gradient-text">
          Experience & Skills
        </h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {[
            {
              title: "Data Analytics",
              desc: "Revenue analytics, Power BI dashboards, SQL queries, data visualization",
              icon: "📊",
            },
            {
              title: "Machine Learning",
              desc: "Credit risk assessment, bankruptcy prediction, XGBoost, Random Forest, SMOTE",
              icon: "🤖",
            },
            {
              title: "Full-Stack Development",
              desc: "Next.js, Django, Three.js, geospatial platforms, RESTful APIs",
              icon: "💻",
            },
            {
              title: "Tools & Technologies",
              desc: "Python, TypeScript, React, Power BI, Git, SQL, SHAP explainability",
              icon: "🛠️",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group flex gap-4 p-6 bg-gradient-to-r from-yellow-400/5 to-transparent border border-yellow-400/20 rounded-lg hover:border-yellow-400/50 hover:from-yellow-400/10 transition-all duration-300"
            >
              <div className="text-4xl group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-center gradient-text">
          Education
        </h2>
        <div className="max-w-3xl mx-auto">
          <div className="p-8 bg-gradient-to-br from-yellow-400/10 to-transparent border border-yellow-400/20 rounded-xl">
            <div className="flex items-start gap-6">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden border-2 border-yellow-400/30">
                <Image
                  src="https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=80"
                  alt="IIT Roorkee"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-yellow-400">
                  IIT Roorkee
                </h3>
                <p className="text-lg text-gray-300 mt-1">
                  B.Tech in Civil Engineering
                </p>
                <p className="text-gray-400 mt-2">
                  Pursuing undergraduate degree with focus on data analytics and
                  software development
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
