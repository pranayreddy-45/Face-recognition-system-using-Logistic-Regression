import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/layout/Layout';
import HotelCard from '../components/hotel/HotelCard';
import Button from '../components/ui/Button';
import { useHotels } from '../context/HotelContext';
import { SearchFilters } from '../types';
import { AMENITIES } from '../data/mockData';

const HotelListingPage: React.FC = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const { searchHotels, searchResults, isLoading } = useHotels();
  
  const [filters, setFilters] = useState<SearchFilters>({
    location: queryParams.get('location') || '',
    checkIn: queryParams.get('checkIn') || '',
    checkOut: queryParams.get('checkOut') || '',
    guests: Number(queryParams.get('guests')) || 2,
    minPrice: 0,
    maxPrice: 1000,
    amenities: [],
    rating: 0
  });
  
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Update filters when URL query params change
    setFilters(prev => ({
      ...prev,
      location: queryParams.get('location') || prev.location,
      checkIn: queryParams.get('checkIn') || prev.checkIn,
      checkOut: queryParams.get('checkOut') || prev.checkOut,
      guests: Number(queryParams.get('guests')) || prev.guests
    }));
  }, [queryParams]);

  useEffect(() => {
    // Search hotels when filters change
    searchHotels(filters);
  }, [filters, searchHotels]);

  const handleAmenityToggle = (amenity: string) => {
    setFilters(prev => {
      const currentAmenities = prev.amenities || [];
      if (currentAmenities.includes(amenity)) {
        return {
          ...prev,
          amenities: currentAmenities.filter(a => a !== amenity)
        };
      } else {
        return {
          ...prev,
          amenities: [...currentAmenities, amenity]
        };
      }
    });
  };

  const handleRatingChange = (rating: number) => {
    setFilters(prev => ({
      ...prev,
      rating
    }));
  };

  const handlePriceChange = (min: number, max: number) => {
    setFilters(prev => ({
      ...prev,
      minPrice: min,
      maxPrice: max
    }));
  };

  const clearFilters = () => {
    setFilters(prev => ({
      ...prev,
      minPrice: 0,
      maxPrice: 1000,
      amenities: [],
      rating: 0
    }));
  };

  return (
    <Layout>
      <div className="pt-20 pb-12 bg-neutral-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            {/* Filters Sidebar */}
            <motion.div 
              className={`w-full md:w-1/4 lg:w-1/5 bg-white rounded-lg shadow-sm overflow-hidden ${showFilters ? 'block' : 'hidden md:block'}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold">Filter Results</h2>
              </div>
              
              <div className="p-4 border-b">
                <h3 className="font-medium mb-3">Price Range</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-neutral-500">${filters.minPrice}</span>
                  <span className="text-sm text-neutral-500">${filters.maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="50"
                  value={filters.maxPrice}
                  onChange={(e) => handlePriceChange(filters.minPrice || 0, Number(e.target.value))}
                  className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              
              <div className="p-4 border-b">
                <h3 className="font-medium mb-3">Rating</h3>
                <div className="flex space-x-2">
                  {[5, 4, 3, 2, 1].map(rating => (
                    <button
                      key={rating}
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        filters.rating === rating ? 'bg-primary-600 text-white' : 'bg-neutral-100 text-neutral-700'
                      }`}
                      onClick={() => handleRatingChange(rating)}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-medium mb-3">Amenities</h3>
                <div className="space-y-2">
                  {AMENITIES.slice(0, 8).map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`amenity-${index}`}
                        checked={(filters.amenities || []).includes(amenity)}
                        onChange={() => handleAmenityToggle(amenity)}
                        className="w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
                      />
                      <label htmlFor={`amenity-${index}`} className="ml-2 text-sm text-neutral-700">
                        {amenity}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-4 border-t">
                <Button variant="outline" size="sm" fullWidth onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            </motion.div>
            
            {/* Hotel Listings */}
            <div className="w-full md:w-3/4 lg:w-4/5">
              <div className="flex justify-between items-center mb-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <h1 className="text-2xl font-semibold">
                    {filters.location ? `Hotels in ${filters.location}` : 'All Hotels'}
                  </h1>
                  <p className="text-neutral-500">
                    {searchResults.length} {searchResults.length === 1 ? 'hotel' : 'hotels'} found
                  </p>
                </motion.div>
                
                <button
                  className="md:hidden bg-white p-2 rounded-md shadow-sm"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-neutral-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                </button>
              </div>
              
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array(6).fill(0).map((_, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md h-96 animate-pulse">
                      <div className="h-48 bg-neutral-200 rounded-t-lg"></div>
                      <div className="p-4 space-y-3">
                        <div className="h-6 bg-neutral-200 rounded"></div>
                        <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
                        <div className="h-20 bg-neutral-200 rounded"></div>
                        <div className="h-10 bg-neutral-200 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : searchResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {searchResults.map((hotel, index) => (
                    <motion.div
                      key={hotel.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <HotelCard hotel={hotel} featured={hotel.featured} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div
                  className="text-center py-16 bg-white rounded-lg shadow-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-neutral-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h2 className="text-xl font-semibold mb-2">No hotels found</h2>
                  <p className="text-neutral-500 mb-6">
                    Try adjusting your filters or search for a different location
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HotelListingPage;