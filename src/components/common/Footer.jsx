import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
                <span className="text-ink font-bold">📷</span>
              </div>
              <span className="text-2xl font-bold text-paper">PhotoPortfolio</span>
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Professional photography platform. Showcase your work, sell your art, and connect with clients worldwide.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a href="#" title="Facebook" className="text-muted hover:text-gold transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" title="Instagram" className="text-muted hover:text-gold transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C8.396 0 7.609.034 6.298.102 4.987.17 4.114.334 3.403.603c-.711.269-1.315.633-1.917 1.235C.885 2.44.521 3.044.252 3.755c-.269.711-.433 1.584-.501 2.895C-.034 7.609 0 8.396 0 12.017s-.034 4.408.102 5.719c.068 1.311.232 2.184.501 2.895.269.711.633 1.315 1.235 1.917.602.602 1.206.966 1.917 1.235.711.269 1.584.433 2.895.501C7.609 23.966 8.396 24 12.017 24s4.408-.034 5.719-.102c1.311-.068 2.184-.232 2.895-.501.711-.269 1.315-.633 1.917-1.235.602-.602.966-1.206 1.235-1.917.269-.711.433-1.584.501-2.895.068-1.311.102-2.098.102-5.719s.034-4.408-.102-5.719c-.068-1.311-.232-2.184-.501-2.895-.269-.711-.633-1.315-1.235-1.917C21.56 1.115 20.956.751 20.245.482c-.711-.269-1.584-.433-2.895-.501C16.425.034 15.638 0 12.017 0zm0 5.836c-3.403 0-6.181 2.778-6.181 6.181s2.778 6.181 6.181 6.181 6.181-2.778 6.181-6.181-2.778-6.181-6.181-6.181zm0 10.194c-2.196 0-3.981-1.785-3.981-3.981s1.785-3.981 3.981-3.981 3.981 1.785 3.981 3.981-1.785 3.981-3.981 3.981zm6.406-11.845c-.796 0-1.441.645-1.441 1.441s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.441-1.441-1.441z" />
                </svg>
              </a>
              <a href="#" title="Twitter" className="text-muted hover:text-gold transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417a9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a href="#" title="LinkedIn" className="text-muted hover:text-gold transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-paper font-semibold mb-6">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-muted hover:text-gold transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-gray-400 hover:text-indigo-400 transition">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-indigo-400 transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-indigo-400 transition">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-400 hover:text-indigo-400 transition">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-paper font-semibold mb-6">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-indigo-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-indigo-400 transition">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition">
                  Community
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-paper font-semibold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-indigo-400 transition">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-charcoal my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted text-sm">
            © {currentYear} PhotoPortfolio. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm mt-4 md:mt-0">
            <a href="#" className="text-muted hover:text-gold transition">
              Status
            </a>
            <a href="#" className="text-muted hover:text-gold transition">
              Accessibility
            </a>
            <a href="#" className="text-muted hover:text-gold transition">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
