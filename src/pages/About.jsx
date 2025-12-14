import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">About Us</h1>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-lg mb-6">
            Welcome to PhotoPortfolio Pro, the premier platform for photographers to showcase their work and connect with clients.
          </p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">Our Mission</h2>
          <p className="mb-6">
            We believe every photographer deserves a beautiful, professional online presence without the hassle of building and maintaining their own website. Our mission is to provide photographers with the tools they need to display their work beautifully, sell their products and services, and grow their business.
          </p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">For Photographers</h2>
          <p className="mb-6">
            Whether you're a professional photographer looking to expand your online presence or an amateur wanting to share your work with the world, PhotoPortfolio Pro offers everything you need in one simple platform.
          </p>
          
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Beautiful, customizable portfolio templates</li>
            <li>Integrated e-commerce for selling prints and digital downloads</li>
            <li>Service booking and payment processing</li>
            <li>Client management tools</li>
            <li>Built-in SEO and analytics</li>
          </ul>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">For Clients</h2>
          <p className="mb-6">
            Discover amazing photographers from around the world, purchase high-quality prints, or book photography services for your next event, portrait session, or commercial project.
          </p>
          
          <div className="bg-primary-50 p-6 rounded-lg mt-8">
            <h3 className="text-xl font-bold mb-4">Get Started Today</h3>
            <p>
              Ready to showcase your photography or find the perfect photographer for your needs? Join our community today!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;