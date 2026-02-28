import { useState } from "react";

const PropertyGallery = ({ images }) => {
  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div>
      {/* Main Image */}
      <div className="relative">
        <img
          src={images[index]}
          className="w-full h-96 object-cover rounded"
        />

        <button
          onClick={prevImage}
          className="absolute left-2 top-1/2 bg-black text-white px-3 py-1"
        >
          ◀
        </button>

        <button
          onClick={nextImage}
          className="absolute right-2 top-1/2 bg-black text-white px-3 py-1"
        >
          ▶
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-3 mt-3">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setIndex(i)}
            className={`h-20 w-28 object-cover cursor-pointer border ${
              i === index ? "border-blue-500" : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PropertyGallery;