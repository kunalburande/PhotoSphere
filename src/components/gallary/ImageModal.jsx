import React from 'react';

const ImageModal = ({ image, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="relative bg-white rounded-lg max-w-4xl w-full max-h-screen overflow-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="p-4">
          <img
            src={image.imageUrl}
            alt={image.title}
            className="w-full h-auto max-h-[70vh] object-contain"
          />
          <div className="mt-4">
            <h2 className="text-xl font-bold">{image.title}</h2>
            {image.description && (
              <p className="text-gray-600 mt-2">{image.description}</p>
            )}
            {image.tags && image.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {image.tags.map(tag => (
                  <span key={tag} className="bg-gray-100 px-2 py-1 rounded text-sm text-gray-700">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;