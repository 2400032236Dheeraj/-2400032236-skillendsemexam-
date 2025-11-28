import React, { useState } from "react";
import "./ImageGallery.css";

const images = [
  { id: 1, src: "/images/photo1.jpg", alt: "Photo 1" },
  { id: 2, src: "/images/photo2.jpg", alt: "Photo 2" },
  { id: 3, src: "/images/photo3.jpg", alt: "Photo 3" },
  { id: 4, src: "/images/photo4.jpg", alt: "Photo 4" },
];

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="gallery-container">
      <h2 className="gallery-title">Student Project Image Gallery</h2>

      <div className="gallery-grid">
        {images.map(img => (
          <img
            key={img.id}
            src={img.src}
            alt={img.alt}
            className="gallery-img"
            onClick={() => setSelectedImage(img.src)}
          />
        ))}
      </div>

      {/* MODAL */}
      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Selected" className="modal-img" />
        </div>
      )}
    </div>
  );
}
