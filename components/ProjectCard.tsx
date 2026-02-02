"use client";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  desc: string;
  image?: string;
  tags?: string[];
}

export default function ProjectCard({
  title,
  desc,
  image,
  tags,
}: ProjectCardProps) {
  return (
    <div className="group relative overflow-hidden bg-gradient-to-br from-yellow-400/5 to-transparent border border-yellow-400/20 rounded-xl hover:border-yellow-400/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-yellow-400/10">
      {image && (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        </div>
      )}

      <div className={`p-6 ${image ? "relative" : ""}`}>
        <h3 className="text-xl font-semibold text-yellow-400 mb-3 group-hover:text-yellow-300 transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">{desc}</p>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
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
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </div>
    </div>
  );
}
