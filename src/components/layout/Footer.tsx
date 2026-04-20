import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, CreditCard, Shield, Truck, Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Stay in the Loop</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive offers, new arrivals, and style inspiration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-4">ShopHub</h4>
              <p className="text-gray-300 leading-relaxed">
                Your trusted online shopping destination for quality products, great prices, and exceptional service.
              </p>
              <div className="flex flex-col space-y-2 pt-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Facebook
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Twitter
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  Instagram
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-300">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="text-gray-300 hover:text-white transition-colors duration-300">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/become-seller" className="text-gray-300 hover:text-white transition-colors duration-300">
                    Become a Seller
                  </Link>
                </li>
                <li>
                  <Link to="/support" className="text-gray-300 hover:text-white transition-colors duration-300">
                    Customer Support
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-300">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-4">Customer Service</h4>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3 text-gray-300">
                  <Phone className="h-4 w-4 text-blue-400" />
                  <span>+91 22-3344-5567</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <Mail className="h-4 w-4 text-blue-400" />
                  <span>support@shophub.in</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span>Mumbai, India</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300">
                  <Truck className="h-4 w-4 text-blue-400" />
                  <span>Free Shipping on orders above ₹4,150</span>
                </li>
              </ul>
            </div>

            {/* Payment & Security */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold mb-4">Payment & Security</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-300">
                  <Shield className="h-4 w-4 text-green-400" />
                  <span>100% Secure Payments</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <CreditCard className="h-4 w-4 text-green-400" />
                  <span>Multiple Payment Options</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Heart className="h-4 w-4 text-red-400" />
                  <span>30-Day Return Policy</span>
                </div>
              </div>
              
              {/* Payment Methods */}
              <div className="pt-4">
                <p className="text-sm text-gray-400 mb-3">We Accept:</p>
                <div className="flex space-x-2">
                  <div className="bg-white px-3 py-2 rounded text-xs font-bold text-gray-900">VISA</div>
                  <div className="bg-white px-3 py-2 rounded text-xs font-bold text-gray-900">MC</div>
                  <div className="bg-white px-3 py-2 rounded text-xs font-bold text-gray-900">UPI</div>
                  <div className="bg-white px-3 py-2 rounded text-xs font-bold text-gray-900">COD</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} ShopHub. All rights reserved. Made with ❤️ in India.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Cookie Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
