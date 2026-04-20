import { useState } from 'react';
import { Headphones, Clock, Shield, Mail, MessageCircle, Phone, Send, CheckCircle, AlertCircle, HelpCircle, FileText, Settings, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const CustomerSupportPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general'
  });

  const [activeTab, setActiveTab] = useState('contact');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Support request submitted:', formData);
    // Handle form submission
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const faqItems = [
    {
      question: "How do I track my order?",
      answer: "You can track your order by logging into your account and going to 'My Orders'. Click on the order you want to track to see real-time updates."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for most items. Products must be unused and in original packaging. Some items have different return periods."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days. International shipping varies by location."
    },
    {
      question: "How do I become a seller?",
      answer: "You can become a seller by visiting our 'Become a Seller' page and filling out the application form. We'll review your application within 2-3 business days."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, debit cards, PayPal, Apple Pay, and Google Pay. All payments are secure and encrypted."
    },
    {
      question: "How do I contact customer support?",
      answer: "You can reach us through live chat, email at support@example.com, or call us at 1-800-SUPPORT. Our team is available 24/7."
    }
  ];

  const supportOptions = [
    {
      icon: Headphones,
      title: "24/7 Phone Support",
      description: "Call us anytime for immediate assistance",
      contact: "1-800-SUPPORT",
      action: "Call Now"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team in real-time",
      contact: "Available 24/7",
      action: "Start Chat"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us an email and we'll respond within 24 hours",
      contact: "support@example.com",
      action: "Send Email"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-500 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  How Can We
                  <span className="block text-yellow-300">Help You?</span>
                </h1>
                <p className="text-xl md:text-2xl text-blue-100 leading-relaxed mb-8">
                  Our dedicated support team is here to assist you with any questions, concerns, or feedback.
                </p>
              </div>

              {/* Search Bar */}
              <div className="animate-fade-in-up animation-delay-200">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for help articles..."
                    className="w-full px-6 py-4 pr-12 rounded-full text-gray-900 placeholder-gray-500 bg-white shadow-lg focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors duration-300">
                    <Search className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Quick Contact Options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up animation-delay-400">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 cursor-pointer">
                  <MessageCircle className="h-8 w-8 mb-3 text-yellow-300" />
                  <h3 className="font-semibold mb-1">Live Chat</h3>
                  <p className="text-sm text-blue-100">Chat with our team</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 cursor-pointer">
                  <Mail className="h-8 w-8 mb-3 text-yellow-300" />
                  <h3 className="font-semibold mb-1">Email Us</h3>
                  <p className="text-sm text-blue-100">Get response in 24h</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 cursor-pointer">
                  <Phone className="h-8 w-8 mb-3 text-yellow-300" />
                  <h3 className="font-semibold mb-1">Call Us</h3>
                  <p className="text-sm text-blue-100">1-800-SUPPORT</p>
                </div>
              </div>
            </div>

            {/* Right Content - Support Agent Illustration */}
            <div className="relative animate-fade-in-up animation-delay-300">
              <div className="relative">
                {/* Main Support Circle */}
                <div className="w-80 h-80 mx-auto relative">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-full animate-pulse" />
                  <div className="absolute inset-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                    <Headphones className="h-32 w-32 text-white" />
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-10 -right-10 bg-white/20 backdrop-blur-sm p-4 rounded-full animate-bounce">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <div className="absolute -bottom-10 -left-10 bg-white/20 backdrop-blur-sm p-4 rounded-full animate-bounce animation-delay-1000">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <div className="absolute top-1/2 -right-16 bg-white/20 backdrop-blur-sm p-4 rounded-full animate-bounce animation-delay-2000">
                  <Clock className="h-8 w-8 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/5 rounded-full animate-ping" />
        <div className="absolute top-40 right-32 w-24 h-24 bg-white/5 rounded-full animate-ping animation-delay-1000" />
        <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-white/5 rounded-full animate-ping animation-delay-2000" />
        <div className="absolute bottom-40 right-20 w-28 h-28 bg-white/5 rounded-full animate-ping animation-delay-3000" />
      </section>

      {/* Quick Support Options */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Can We Help You?</h2>
            <p className="text-lg text-gray-600">Choose the best way to get in touch with us</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportOptions.map((option, index) => (
              <div key={index} className="text-center p-8 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <option.icon className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{option.title}</h3>
                <p className="text-gray-600 mb-4">{option.description}</p>
                <p className="text-sm text-gray-500 mb-6">{option.contact}</p>
                <Button variant="outline" size="sm">
                  {option.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabbed Content */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-lg shadow-sm p-1 inline-flex">
              <button
                onClick={() => setActiveTab('contact')}
                className={`px-6 py-2 rounded-md transition-colors ${
                  activeTab === 'contact'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact Us
              </button>
              <button
                onClick={() => setActiveTab('faq')}
                className={`px-6 py-2 rounded-md transition-colors ${
                  activeTab === 'faq'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                <HelpCircle className="h-4 w-4 mr-2" />
                FAQ
              </button>
              <button
                onClick={() => setActiveTab('resources')}
                className={`px-6 py-2 rounded-md transition-colors ${
                  activeTab === 'resources'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                <FileText className="h-4 w-4 mr-2" />
                Resources
              </button>
            </div>
          </div>

          {/* Contact Form */}
          {activeTab === 'contact' && (
            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="order">Order Issue</option>
                    <option value="payment">Payment Problem</option>
                    <option value="account">Account Help</option>
                    <option value="technical">Technical Support</option>
                    <option value="seller">Seller Support</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Please describe your issue or question in detail..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Send Message
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>
          )}

          {/* FAQ Section */}
          {activeTab === 'faq' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h3>
                <p className="text-lg text-gray-600">Find quick answers to common questions</p>
              </div>

              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-start">
                      <HelpCircle className="h-5 w-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                      {item.question}
                    </h4>
                    <p className="text-gray-600 ml-8">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resources Section */}
          {activeTab === 'resources' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Helpful Resources</h3>
                <p className="text-lg text-gray-600">Guides and documentation to help you get started</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <FileText className="h-8 w-8 text-blue-600 mr-4 flex-shrink-0" />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">User Guide</h4>
                      <p className="text-gray-600 mb-4">Complete guide to using our platform effectively</p>
                      <Button variant="outline" size="sm">View Guide</Button>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <Settings className="h-8 w-8 text-green-600 mr-4 flex-shrink-0" />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Seller Dashboard</h4>
                      <p className="text-gray-600 mb-4">Learn how to manage your seller account</p>
                      <Button variant="outline" size="sm">Learn More</Button>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <Shield className="h-8 w-8 text-purple-600 mr-4 flex-shrink-0" />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Security & Privacy</h4>
                      <p className="text-gray-600 mb-4">How we protect your data and transactions</p>
                      <Button variant="outline" size="sm">Read More</Button>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start">
                    <AlertCircle className="h-8 w-8 text-orange-600 mr-4 flex-shrink-0" />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Troubleshooting</h4>
                      <p className="text-gray-600 mb-4">Common issues and how to resolve them</p>
                      <Button variant="outline" size="sm">Get Help</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
