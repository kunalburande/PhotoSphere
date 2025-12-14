import React from 'react';
import UploadImageForm from '../../components/gallary/UploadImageForm';

const UploadImage = () => {
  const handleUploadSuccess = (image) => {
    console.log('Image uploaded successfully:', image);
    // You might want to redirect or show a success message
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Upload New Image</h1>
        <UploadImageForm onUploadSuccess={handleUploadSuccess} />
      </div>
    </div>
  );
};

export default UploadImage;