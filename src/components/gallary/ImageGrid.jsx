import React from 'react';
import { useState } from 'react';
import ImageModal from './ImageModal';

const ImageGrid = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  if (!images || images.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No images found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {images.map((image) => (
        <div 
          key={image.id} 
          className="relative group cursor-pointer"
          onClick={() => setSelectedImage(image)}
        >
          <img
            src={image.imageUrl}
            alt={image.title}
            className="w-full h-64 object-cover rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-lg transition-all duration-300 flex items-center justify-center">
            <h3 className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg font-medium">
              {image.title}
            </h3>
          </div>
        </div>
      ))}
      {selectedImage && (
        <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </div>
  );
};

export default ImageGrid;