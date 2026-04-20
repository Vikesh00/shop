import { Link } from 'react-router-dom';
import { ArrowRight, Star, Laptop, Home, Shirt, FootprintsIcon, Dumbbell, Package, Building, Headphones, Shield, Truck, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cartStore';
import { mockProducts, mockCategories } from '@/utils/mockData';

export const HomePage = () => {
  const { addItem, isInCart } = useCartStore();
  const featuredProducts = mockProducts.filter(product => product.featured);
  const topRatedProducts = mockProducts
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-bounce animation-delay-1000"></div>
            <div className="absolute top-20 right-20 w-16 h-16 bg-white/5 rounded-full animate-pulse animation-delay-2000"></div>
            <div className="absolute bottom-10 left-1/4 w-32 h-32 bg-white/5 rounded-full animate-bounce animation-delay-3000"></div>
            <div className="absolute bottom-20 right-1/3 w-24 h-24 bg-white/10 rounded-full animate-pulse animation-delay-4000"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
            <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              <span className="inline-block">Discover</span>{' '}
              <span className="inline-block text-yellow-300 animate-pulse">Amazing</span>{' '}
              <span className="inline-block animate-fade-in-up animation-delay-200">Products</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 animate-fade-in-up animation-delay-300 drop-shadow-lg">
              Shop the latest trends with unbeatable prices
            </p>
            <Link to="/products">
              <Button 
                size="lg" 
                className="bg-white text-purple-600 hover:bg-yellow-300 hover:text-purple-800 transform hover:scale-110 hover:rotate-1 transition-all duration-300 shadow-lg hover:shadow-xl animate-bounce-in animation-delay-500"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 animate-slide-in-right" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {mockCategories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.name}`}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="flex flex-col items-center">
                  {category.name === 'Electronics' && <Laptop className="h-12 w-12 text-blue-600 mb-3" />}
                  {category.name === 'Accessories' && <Package className="h-12 w-12 text-purple-600 mb-3" />}
                  {category.name === 'Footwear' && <FootprintsIcon className="h-12 w-12 text-green-600 mb-3" />}
                  {category.name === 'Home & Kitchen' && <Home className="h-12 w-12 text-orange-600 mb-3" />}
                  {category.name === 'Sports' && <Dumbbell className="h-12 w-12 text-red-600 mb-3" />}
                  {category.name === 'Furniture' && <Package className="h-12 w-12 text-indigo-600 mb-3" />}
                  {category.name === 'Outdoor' && <Package className="h-12 w-12 text-teal-600 mb-3" />}
                  <h3 className="font-medium text-gray-900 mt-2">{category.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{category.productCount} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                </Link>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">({product.rating})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
                    <Button 
                      size="sm" 
                      onClick={() => addItem(product)}
                      disabled={isInCart(product.id)}
                      className={`${isInCart(product.id) ? 'animate-pulse bg-green-600 hover:bg-green-700' : 'transform hover:scale-105 transition-transform duration-200 relative overflow-hidden'}`}
                    >
                      <span className={`${isInCart(product.id) ? '' : 'relative'}`}>
                        {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                        {!isInCart(product.id) && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="absolute w-1 h-1 bg-white animate-ping" />
                            <span className="absolute w-1 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 animate-ping animation-delay-100" />
                            <span className="absolute w-2 h-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-full animate-ping animation-delay-200" />
                          </span>
                        )}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Top Rated Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topRatedProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                </Link>
                <h3 className="font-medium text-gray-900 mb-2">{product.name}</h3>
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-1 text-xs text-gray-600">({product.rating})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                  <Button 
                    size="sm" 
                    onClick={() => addItem(product)}
                    disabled={isInCart(product.id)}
                    className={`${isInCart(product.id) ? 'animate-pulse bg-green-600 hover:bg-green-700' : 'transform hover:scale-105 transition-transform duration-200 relative overflow-hidden'}`}
                  >
                    <span className={`${isInCart(product.id) ? '' : 'relative'}`}>
                      {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                      {!isInCart(product.id) && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="absolute w-1 h-1 bg-white animate-ping" />
                          <span className="absolute w-1 h-1 bg-gradient-to-r from-red-500 to-orange-600 animate-ping animation-delay-100" />
                          <span className="absolute w-2 h-2 bg-gradient-to-r from-orange-600 to-yellow-500 rounded-full animate-ping animation-delay-200" />
                        </span>
                      )}
                    </span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Seller Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in-up">
                Become a Seller
              </h2>
              <p className="text-lg mb-8 text-indigo-100 animate-fade-in-up animation-delay-200">
                Join thousands of successful sellers on our platform. Reach millions of customers and grow your business with our powerful seller tools.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3 animate-fade-in-up animation-delay-300">
                  <Award className="h-6 w-6 text-yellow-300" />
                  <span>Zero listing fees for first 3 months</span>
                </div>
                <div className="flex items-center space-x-3 animate-fade-in-up animation-delay-400">
                  <Truck className="h-6 w-6 text-yellow-300" />
                  <span>Free shipping labels and tracking</span>
                </div>
                <div className="flex items-center space-x-3 animate-fade-in-up animation-delay-500">
                  <Shield className="h-6 w-6 text-yellow-300" />
                  <span>Advanced seller protection</span>
                </div>
              </div>
              <Link to="/become-seller">
                <Button 
                  size="lg" 
                  className="bg-white text-indigo-600 hover:bg-yellow-300 hover:text-indigo-800 transform hover:scale-105 transition-all duration-300 animate-bounce-in animation-delay-600"
                >
                  Start Selling Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div className="flex justify-center animate-fade-in-up animation-delay-400">
              <Building className="h-64 w-64 text-white/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Support Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
              Customer Support
            </h2>
            <p className="text-lg text-gray-600 animate-fade-in-up animation-delay-200">
              We're here to help you 24/7 with any questions or concerns
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-white p-8 rounded-lg shadow-sm hover:shadow-lg transition-shadow animate-fade-in-up animation-delay-300">
              <Headphones className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">24/7 Support</h3>
              <p className="text-gray-600 mb-4">
                Get help anytime, anywhere with our dedicated support team
              </p>
              <Link to="/support">
                <Button variant="outline" size="sm">
                  Contact Support
                </Button>
              </Link>
            </div>
            
            <div className="text-center bg-white p-8 rounded-lg shadow-sm hover:shadow-lg transition-shadow animate-fade-in-up animation-delay-400">
              <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quick Response</h3>
              <p className="text-gray-600 mb-4">
                Average response time under 2 hours for all inquiries
              </p>
              <Link to="/support">
                <Button variant="outline" size="sm">
                  Live Chat
                </Button>
              </Link>
            </div>
            
            <div className="text-center bg-white p-8 rounded-lg shadow-sm hover:shadow-lg transition-shadow animate-fade-in-up animation-delay-500">
              <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Buyer Protection</h3>
              <p className="text-gray-600 mb-4">
                Shop with confidence knowing your purchases are protected
              </p>
              <Link to="/support">
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
