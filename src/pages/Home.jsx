import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gray-900 text-white">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-50"
            src="/assets/images/hero-bg.jpg"
            alt="Photography background"
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Showcase Your Photography
          </h1>
          <p className="mt-6 text-xl max-w-3xl mx-auto">
            Create your professional portfolio and sell your work online with our powerful platform.
          </p>
          <div className="mt-10">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-block bg-primary-500 border border-transparent rounded-md py-3 px-8 font-medium text-white hover:bg-primary-600"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                to="/register"
                className="inline-block bg-primary-500 border border-transparent rounded-md py-3 px-8 font-medium text-white hover:bg-primary-600"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to showcase your work
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: 'Beautiful Portfolio',
                  description: 'Showcase your best work with customizable galleries and layouts.',
                  icon: '📷',
                },
                {
                  name: 'Online Store',
                  description: 'Sell prints, digital downloads, and photography services directly to clients.',
                  icon: '🛒',
                },
                {
                  name: 'Booking System',
                  description: 'Let clients book your services online with a built-in calendar and payment system.',
                  icon: '📅',
                },
                {
                  name: 'Client Management',
                  description: 'Keep track of your clients, orders, and communications in one place.',
                  icon: '👥',
                },
                {
                  name: 'Analytics',
                  description: 'See which of your photos are most popular and where your visitors are coming from.',
                  icon: '📊',
                },
                {
                  name: 'Mobile Friendly',
                  description: 'Your portfolio looks great on any device, from desktop to smartphone.',
                  icon: '📱',
                },
              ].map((feature) => (
                <div key={feature.name} className="pt-6">
                  <div className="flow-root bg-gray-50 rounded-lg px-6 pb-8">
                    <div className="-mt-6">
                      <div>
                        <span className="inline-flex items-center justify-center p-3 bg-primary-500 rounded-md shadow-lg text-2xl text-white">
                          {feature.icon}
                        </span>
                      </div>
                      <h3 className="mt-8 text-lg font-medium text-gray-900">{feature.name}</h3>
                      <p className="mt-5 text-base text-gray-500">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-primary-700">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Ready to showcase your work?</span>
            <span className="block">Start your portfolio today.</span>
          </h2>
          <Link
            to="/register"
            className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-primary-50 sm:w-auto"
          >
            Sign up for free
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;