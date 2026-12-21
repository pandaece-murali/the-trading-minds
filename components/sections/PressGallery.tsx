"use client";

import ImageSlider from "../ui/ImageSlider";

export default function PressGallery() {
  const images: string[] = [];

  return (
    <section className="py-8 px-4 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex flex-col">
          <ImageSlider
            categoryLabel=""
            images={images}
            priorityFirstSlide={true}
          />
        </div>
      </div>
    </section>
  );
}
