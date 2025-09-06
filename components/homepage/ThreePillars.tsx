import Image from "next/image";
import { ReactNode } from "react";

type Pillar = {
  icon: ReactNode;
  title: string;
  description: string;
  backgroundImage: string;
};

type ThreePillarsProps = {
  data: {
    sectionTitle: string;
    sectionSubtitle: string;
    pillars: Pillar[];
  };
};

export default function ThreePillars({ data }: ThreePillarsProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          {data.sectionTitle}
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16">
          {data.sectionSubtitle}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {data.pillars.map((pillar, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-2xl h-96 group"
            >
              <Image
                src={pillar.backgroundImage}
                alt={pillar.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative z-10 flex flex-col justify-center items-center h-full text-white p-6">
                <div className="p-6 bg-white/20 rounded-2xl mb-6">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
