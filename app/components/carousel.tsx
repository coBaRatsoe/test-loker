import React, { useState } from "react";
import { imageCarousel } from "~/assets";

// interface CarouselProps {
//   images: string[];
// }

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? imageCarousel.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === imageCarousel.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    /* Carousel Section */
    <section id="carousel-section" className="mb-4">
      <div className="relative overflow-hidden ">
        <div
          className="h-44 sm:h-93.5 lg:h-125  w-full object-cover bg-no-repeat bg-cover rounded-2xl grayscale-75"
          style={{ backgroundImage: ` url(${imageCarousel[currentIndex]})` }}
        ></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-22 sm:w-44 lg:w-60  text-white">
            <h2 className="text-[15.22px] sm:text-[32px] lg:text-[43px] font-bold tracking-wide">
              <span className="opacity-80">Frontend</span> — Mockup
            </h2>
          </div>
        </div>

        {/* Arrows action */}
        <button
          onClick={prevSlide}
          className="absolute cursor-pointer  left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/40 w-10 h-10 text-2xl text-white "
        >
          &#8249;
        </button>
        <button
          onClick={nextSlide}
          className="absolute cursor-pointer   right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10  hover:bg-white/40 w-10 h-10 text-2xl text-white"
        >
          &#8250;
        </button>
      </div>
    </section>
  );
}
