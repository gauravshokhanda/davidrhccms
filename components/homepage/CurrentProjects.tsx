import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import {
  ReactElement,
  JSXElementConstructor,
  ReactNode,
  PromiseLikeOfReactNode,
  ReactPortal,
  Key,
} from "react";

interface Project {
  backgroundImage: string | StaticImport;
  title: React.ReactNode;
  icon: React.ReactNode;
  status: React.ReactNode;
  description: React.ReactNode;
}

interface CurrentProjectsProps {
  data: {
    sectionTitle: string;
    sectionSubtitle: string;
    projects: Project[];
    ctaLink: string;
    ctaText: string;
  };
}

export default function CurrentProjects({ data }: CurrentProjectsProps) {
  return (
    <section className="py-20 bg-light-purple">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {data.sectionTitle}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {data.sectionSubtitle}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {data.projects.map(
            (
              project: {
                backgroundImage: string | StaticImport;
                title:
                  | string
                  | number
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | PromiseLikeOfReactNode
                  | null
                  | undefined;
                icon:
                  | string
                  | number
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | ReactPortal
                  | PromiseLikeOfReactNode
                  | null
                  | undefined;
                status:
                  | string
                  | number
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | ReactPortal
                  | PromiseLikeOfReactNode
                  | null
                  | undefined;
                description:
                  | string
                  | number
                  | boolean
                  | ReactElement<any, string | JSXElementConstructor<any>>
                  | Iterable<ReactNode>
                  | ReactPortal
                  | PromiseLikeOfReactNode
                  | null
                  | undefined;
              },
              index: Key | null | undefined
            ) => (
              <div
                key={index}
                className="relative rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group h-80"
              >
                {/* Background Image */}
                <Image
                  src={project.backgroundImage}
                  alt={
                    typeof project.title === "string"
                      ? project.title
                      : "Project image"
                  }
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-300"></div>

                {/* Card Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg group-hover:bg-white/30 transition-colors duration-300">
                        {project.icon}
                      </div>
                      <span className="text-sm font-medium text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-space-grotesk text-xl font-semibold text-white mb-3">
                      {project.title}
                    </h3>

                    <p className="text-white/90 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <Link
                    href={data.ctaLink}
                    className="text-white hover:text-white/80 font-medium inline-flex items-center transition-colors duration-200 self-start"
                  >
                    {data.ctaText}
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
