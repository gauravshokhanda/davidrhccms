import Link from "next/link";
import { ReactNode } from "react";

type Way = {
  icon: ReactNode;
  title: string;
  description: string;
  action: string;
  href: string;
  bgColor: string;
};

type WaysToJoinProps = {
  data: {
    sectionTitle: string;
    sectionSubtitle: string;
    ways: Way[];
  };
};

export default function WaysToJoin({ data }: WaysToJoinProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          {data.sectionTitle}
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16">
          {data.sectionSubtitle}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {data.ways.map((way, i) => (
            <div key={i} className={`${way.bgColor} p-8 rounded-xl text-white`}>
              <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                {way.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4">{way.title}</h3>
              <p className="mb-6">{way.description}</p>
              <Link href={way.href} className="border px-6 py-3 rounded-lg">
                {way.action}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
