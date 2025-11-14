import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import SearchForm from '../components/hotel/SearchForm';
import HotelCard from '../components/hotel/HotelCard';
import Button from '../components/ui/Button';
import { useHotels } from '../context/HotelContext';

const HomePage: React.FC = () => {
  const { featuredHotels, getFeaturedHotels, isLoading } = useHotels();

  useEffect(() => {
    getFeaturedHotels();
  }, [getFeaturedHotels]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] bg-cover bg-center flex items-center justify-center" 
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/2869215/pexels-photo-2869215.jpeg)' }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-6">
              Experience Luxury <br className="hidden md:block" />
              Like Never Before
            </h1>
            <p className="text-lg md:text-xl text-white mb-10 max-w-2xl mx-auto">
              Discover handpicked luxury hotels and unforgettable destinations for your perfect getaway
            </p>
            
            <div className="max-w-4xl mx-auto">
              <SearchForm />
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <ArrowDown size={30} />
        </motion.div>
      </section>

      {/* Featured Hotels Section */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-neutral-900 mb-4">
                Featured Luxury Stays
              </h2>
              <p className="text-neutral-600 max-w-2xl mx-auto">
                Discover our most exclusive properties handpicked for exceptional experiences
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? (
              Array(3).fill(0).map((_, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md h-96 animate-pulse">
                  <div className="h-48 bg-neutral-200 rounded-t-lg"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-6 bg-neutral-200 rounded"></div>
                    <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
                    <div className="h-20 bg-neutral-200 rounded"></div>
                    <div className="h-10 bg-neutral-200 rounded"></div>
                  </div>
                </div>
              ))
            ) : (
              featuredHotels.map(hotel => (
                <motion.div 
                  key={hotel.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <HotelCard hotel={hotel} featured />
                </motion.div>
              ))
            )}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/hotels">
              <Button variant="outline" size="lg" className="group">
                View All Hotels
                <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-neutral-900 mb-4">
              Why Choose LuxuryStays
            </h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Experience the difference with our premium hotel booking service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Curated Selection</h3>
              <p className="text-neutral-600">
                We handpick only the finest hotels and accommodations to ensure a premium experience for every guest.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure Booking</h3>
              <p className="text-neutral-600">
                Our secure payment system and best price guarantee provide peace of mind with every reservation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="bg-primary-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
              <p className="text-neutral-600">
                Our dedicated concierge team is available around the clock to assist with any requests or concerns.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
              Popular Destinations
            </h2>
            <p className="text-neutral-300 max-w-2xl mx-auto">
              Explore our most sought-after locations for your next adventure
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
            >
              <img 
                src="https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg" 
                alt="Paris" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity group-hover:bg-opacity-30"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-xl font-semibold">Paris</h3>
                <p className="text-sm">France</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
            >
              <img 
                src="https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg" 
                alt="New York" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity group-hover:bg-opacity-30"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-xl font-semibold">New York</h3>
                <p className="text-sm">USA</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
            >
              <img 
                src="https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg" 
                alt="Tokyo" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity group-hover:bg-opacity-30"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-xl font-semibold">Tokyo</h3>
                <p className="text-sm">Japan</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
            >
              <img 
                src="https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg" 
                alt="London" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity group-hover:bg-opacity-30"></div>
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="text-xl font-semibold">London</h3>
                <p className="text-sm">UK</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-primary-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-playfair font-bold text-primary-900 mb-4">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-primary-700 mb-6">
                Stay updated with our latest offers, destinations, and travel tips
              </p>
              
              <form className="flex flex-col sm:flex-row gap-3 justify-center">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-4 py-3 flex-grow max-w-md rounded-md border-neutral-300 focus:ring-primary-500 focus:border-primary-500"
                  required
                />
                <Button type="submit">
                  Subscribe
                </Button>
              </form>
              <p className="text-sm text-neutral-500 mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;