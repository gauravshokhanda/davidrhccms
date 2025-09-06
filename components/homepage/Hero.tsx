"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface CTA {
  href: string;
  text: string;
  icon?: React.ReactNode;
}

interface HeroData {
  backgroundImage: string;
  title: React.ReactNode;
  subtitle: string;
  ctas: CTA[];
  secondaryCTA: {
    href: string;
    text: string;
  };
}

export default function Hero({ data }: { data: HeroData }) {
  const [currentCTA, setCurrentCTA] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentCTA((prev) => (prev + 1) % data.ctas.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [data.ctas.length]);

  return (
    <section className="relative min-h-screen">
      {/* Hero Background Image */}
      <div className="absolute inset-0">
        <Image
          src={data.backgroundImage}
          alt="Community gathering and regenerative landscape"
          fill
          className="object-cover opacity-80"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-space-grotesk text-5xl lg:text-7xl font-bold text-black mb-6 leading-tight drop-shadow-lg">
            {data.title}
          </h1>

          <p className="text-xl lg:text-2xl text-black mb-12 leading-relaxed max-w-3xl mx-auto drop-shadow-md">
            {data.subtitle}
          </p>

          {/* Dynamic CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              href={data.ctas[currentCTA].href}
              className="bg-royal-green text-white px-8 py-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 font-medium flex items-center space-x-2 group"
            >
              {data.ctas[currentCTA].icon}
              <span>{data.ctas[currentCTA].text}</span>
            </Link>

            <Link
              href={data.secondaryCTA.href}
              className="text-white border border-white px-8 py-4 rounded-lg hover:bg-white hover:text-gray-900 transition-all duration-300 font-medium backdrop-blur-sm"
            >
              {data.secondaryCTA.text}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
