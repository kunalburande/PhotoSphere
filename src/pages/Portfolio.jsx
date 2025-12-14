import React, { useState, useEffect } from 'react';
import ImageGrid from '../components/gallary/ImageGrid';
import CategoryFilter from '../components/gallary/CategoryFilter';
import LoadingSpinner from '../components/common/LoadingSpinner';
import api from '../utils/api';

const Portfolio = () => {
  const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await api.get('/gallery');
        setImages(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchImages();
  }, []);

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  const categories = ['all', ...new Set(images.map(img => img.category).filter(Boolean))];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Portfolio Gallery</h1>
      <CategoryFilter 
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      ) : (
        <ImageGrid images={filteredImages} />
      )}
    </div>
  );
};

export default Portfolio;