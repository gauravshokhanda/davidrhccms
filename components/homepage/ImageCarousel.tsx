"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

type Slide = {
  image: string;
  caption: string;
  credit?: string;
};

interface ImageCarouselProps {
  data: {
    sectionTitle?: string;
    sectionSubtitle?: string;
    slides: Slide[];
  };
}

export default function ImageCarousel({ data }: ImageCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % data.slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [data.slides.length]);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % data.slides.length);

  const prevSlide = () =>
    setCurrentSlide(
      (prev) => (prev - 1 + data.slides.length) % data.slides.length
    );

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {data.sectionTitle && (
          <div className="text-center mb-10">
            <h2 className="font-space-grotesk text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {data.sectionTitle}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {data.sectionSubtitle}
            </p>
          </div>
        )}

        {/* Carousel */}
        <div className="relative">
          <div className="aspect-[21/9] bg-light-green rounded-2xl overflow-hidden relative">
            <Image
              src={data.slides[currentSlide].image}
              alt={data.slides[currentSlide].caption}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Nav Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} className="text-gray-700" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg"
              aria-label="Next image"
            >
              <ChevronRight size={24} className="text-gray-700" />
            </button>

            {/* Caption */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 rounded-lg p-4">
              <p className="font-medium text-gray-900">
                {data.slides[currentSlide].caption}
              </p>
              {data.slides[currentSlide].credit && (
                <p className="text-sm text-gray-600 mt-1">
                  {data.slides[currentSlide].credit}
                </p>
              )}
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center space-x-2 mt-6">
            {data.slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentSlide
                    ? "bg-royal-green w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
