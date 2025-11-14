import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { format, addDays, differenceInDays } from 'date-fns';
import { MapPin, Star, Calendar, Users, X, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useHotels } from '../context/HotelContext';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { Hotel, Room } from '../types';

const HotelDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getHotelById, isLoading } = useHotels();
  const { createBooking } = useBooking();
  const { isAuthenticated } = useAuth();
  
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [checkIn, setCheckIn] = useState<Date>(new Date());
  const [checkOut, setCheckOut] = useState<Date>(addDays(new Date(), 3));
  const [guests, setGuests] = useState(2);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchHotel = async () => {
      if (id) {
        const hotelData = await getHotelById(id);
        if (hotelData) {
          setHotel(hotelData);
        } else {
          navigate('/hotels');
        }
      }
    };
    
    fetchHotel();
  }, [id, getHotelById, navigate]);

  const handleBookNow = (room: Room) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/hotel/${id}` } });
      return;
    }
    
    setSelectedRoom(room);
    setShowBookingForm(true);
  };

  const handleBookingSubmit = async () => {
    if (!hotel || !selectedRoom) return;
    
    setIsBooking(true);
    
    try {
      const booking = await createBooking(
        hotel,
        selectedRoom,
        checkIn,
        checkOut,
        guests
      );
      
      if (booking) {
        setBookingSuccess(true);
        setTimeout(() => {
          navigate('/bookings');
        }, 3000);
      }
    } catch (error) {
      console.error('Error creating booking:', error);
    } finally {
      setIsBooking(false);
    }
  };

  const calculateTotalPrice = (): number => {
    if (!selectedRoom) return 0;
    const nights = differenceInDays(checkOut, checkIn);
    return selectedRoom.price * nights;
  };

  const nextImage = () => {
    if (!hotel) return;
    setActiveImageIndex((prev) => (prev + 1) % hotel.images.length);
  };

  const prevImage = () => {
    if (!hotel) return;
    setActiveImageIndex((prev) => (prev - 1 + hotel.images.length) % hotel.images.length);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 pt-24 pb-12">
          <div className="animate-pulse">
            <div className="h-8 bg-neutral-200 rounded w-1/3 mb-4"></div>
            <div className="h-64 bg-neutral-200 rounded mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <div className="h-6 bg-neutral-200 rounded w-1/4 mb-4"></div>
                <div className="h-4 bg-neutral-200 rounded mb-2"></div>
                <div className="h-4 bg-neutral-200 rounded mb-2"></div>
                <div className="h-4 bg-neutral-200 rounded mb-8 w-3/4"></div>
                
                <div className="h-6 bg-neutral-200 rounded w-1/4 mb-4"></div>
                <div className="grid grid-cols-2 gap-2 mb-8">
                  {Array(6).fill(0).map((_, i) => (
                    <div key={i} className="h-8 bg-neutral-200 rounded"></div>
                  ))}
                </div>
                
                <div className="h-6 bg-neutral-200 rounded w-1/4 mb-4"></div>
                <div className="space-y-4">
                  {Array(3).fill(0).map((_, i) => (
                    <div key={i} className="h-28 bg-neutral-200 rounded"></div>
                  ))}
                </div>
              </div>
              <div>
                <div className="h-48 bg-neutral-200 rounded mb-4"></div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!hotel) {
    return (
      <Layout>
        <div className="container mx-auto px-4 pt-24 pb-12 text-center">
          <h1 className="text-2xl font-semibold mb-4">Hotel Not Found</h1>
          <p className="mb-8">The hotel you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate('/hotels')}>
            View All Hotels
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 pt-24 pb-12">
        {/* Hotel Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="text-3xl font-playfair font-bold text-neutral-900">{hotel.name}</h1>
              <div className="flex items-center mt-2">
                <MapPin size={16} className="text-neutral-500 mr-1" />
                <span className="text-neutral-600">{hotel.location}</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex items-center mt-4 md:mt-0"
            >
              <div className="flex items-center bg-primary-50 text-primary-700 px-3 py-1 rounded-md">
                <Star className="fill-current text-primary-500 mr-1" size={18} />
                <span className="font-semibold">{hotel.rating.toFixed(1)}</span>
                <span className="mx-1 text-neutral-400">•</span>
                <span className="text-neutral-600">{hotel.reviews.length} reviews</span>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Image Gallery */}
        <div className="relative mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative h-72 md:h-96 rounded-lg overflow-hidden cursor-pointer"
            onClick={() => setShowGallery(true)}
          >
            <img
              src={hotel.images[activeImageIndex]}
              alt={`${hotel.name} - View ${activeImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-black bg-opacity-50 text-white px-4 py-2 rounded-md">
                View All Photos
              </span>
            </div>
          </motion.div>
          
          <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="bg-white p-2 rounded-full shadow-md hover:bg-neutral-100 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
          </div>
          
          <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="bg-white p-2 rounded-full shadow-md hover:bg-neutral-100 transition-colors"
            >
              <ArrowRight size={20} />
            </button>
          </div>
          
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {hotel.images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIndex(index);
                }}
                className={`w-2 h-2 rounded-full ${
                  index === activeImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-xl font-semibold mb-4">About This Hotel</h2>
              <p className="text-neutral-700 mb-4">{hotel.description}</p>
            </motion.div>
            
            {/* Amenities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="mb-8"
            >
              <h2 className="text-xl font-semibold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3">
                {hotel.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center">
                    <Check size={16} className="text-primary-600 mr-2" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            {/* Rooms */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <h2 className="text-xl font-semibold mb-4">Available Rooms</h2>
              <div className="space-y-4">
                {hotel.rooms.map((room) => (
                  <Card key={room.id} className="p-0">
                    <div className="grid grid-cols-1 sm:grid-cols-3">
                      <div className="sm:col-span-1">
                        <img
                          src={room.images[0]}
                          alt={room.name}
                          className="w-full h-48 object-cover rounded-t-lg sm:rounded-tr-none sm:rounded-l-lg"
                        />
                      </div>
                      <div className="p-4 sm:col-span-2">
                        <div className="flex flex-col sm:flex-row sm:justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{room.name}</h3>
                            <p className="text-sm text-neutral-600 mb-2">
                              Fits up to {room.capacity} {room.capacity === 1 ? 'guest' : 'guests'}
                            </p>
                          </div>
                          <div className="text-right mt-2 sm:mt-0">
                            <p className="text-primary-700 font-semibold text-lg">${room.price}</p>
                            <p className="text-neutral-500 text-sm">per night</p>
                          </div>
                        </div>
                        
                        <p className="text-neutral-700 text-sm mb-4">{room.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {room.amenities.map((amenity, index) => (
                            <span
                              key={index}
                              className="text-xs bg-neutral-100 text-neutral-700 px-2 py-1 rounded-full"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                        
                        <Button onClick={() => handleBookNow(room)}>
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
            
            {/* Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="mt-12"
            >
              <h2 className="text-xl font-semibold mb-6">Guest Reviews</h2>
              
              <div className="flex items-center mb-8">
                <div className="bg-primary-50 text-primary-700 px-4 py-2 rounded-md flex items-center">
                  <Star className="fill-current text-primary-500 mr-2" size={22} />
                  <span className="font-semibold text-2xl">{hotel.rating.toFixed(1)}</span>
                </div>
                <div className="ml-4">
                  <p className="font-medium">{hotel.reviews.length} verified reviews</p>
                </div>
              </div>
              
              <div className="space-y-6">
                {hotel.reviews.map((review) => (
                  <Card key={review.id} padding="md" className="border-l-4 border-l-primary-500">
                    <div className="flex justify-between mb-2">
                      <p className="font-medium">{review.userName}</p>
                      <span className="text-neutral-500 text-sm">{review.date}</span>
                    </div>
                    <div className="flex items-center mb-3">
                      {Array(5).fill(0).map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < review.rating ? 'text-secondary-500 fill-current' : 'text-neutral-300'}
                        />
                      ))}
                    </div>
                    <p className="text-neutral-700">{review.comment}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
          
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <Card className="sticky top-24">
              <h3 className="text-lg font-semibold mb-4">Price Summary</h3>
              <div className="mb-6">
                <p className="text-neutral-700">Starting from</p>
                <p className="text-2xl font-semibold text-primary-700">${Math.min(...hotel.rooms.map(r => r.price))}<span className="text-base font-normal text-neutral-500">/night</span></p>
              </div>
              
              <div className="flex flex-col space-y-3 mb-6">
                <div className="flex items-center">
                  <Calendar size={18} className="text-neutral-500 mr-2" />
                  <span>Available for your dates</span>
                </div>
                <div className="flex items-center">
                  <Users size={18} className="text-neutral-500 mr-2" />
                  <span>Perfect for short stays</span>
                </div>
              </div>
              
              <div className="border-t border-b py-4 my-4">
                <h4 className="font-medium mb-3">Why Book With Us:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check size={16} className="text-primary-600 mr-2 mt-1" />
                    <span className="text-sm">Best rate guarantee</span>
                  </li>
                  <li className="flex items-start">
                    <Check size={16} className="text-primary-600 mr-2 mt-1" />
                    <span className="text-sm">Free cancellation on most rooms</span>
                  </li>
                  <li className="flex items-start">
                    <Check size={16} className="text-primary-600 mr-2 mt-1" />
                    <span className="text-sm">No booking or credit card fees</span>
                  </li>
                </ul>
              </div>
              
              <div className="text-center">
                <Button 
                  size="lg" 
                  fullWidth
                  onClick={() => handleBookNow(hotel.rooms[0])}
                >
                  Book Now
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
      
      {/* Full Screen Gallery */}
      <AnimatePresence>
        {showGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
          >
            <button
              onClick={() => setShowGallery(false)}
              className="absolute top-6 right-6 text-white p-2 rounded-full bg-black bg-opacity-50 hover:bg-opacity-70 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="relative w-full max-w-5xl">
              <img
                src={hotel.images[activeImageIndex]}
                alt={`${hotel.name} - View ${activeImageIndex + 1}`}
                className="w-full max-h-[80vh] object-contain"
              />
              
              <button
                onClick={prevImage}
                className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white p-2 rounded-full bg-black bg-opacity-50 hover:bg-opacity-70 transition-colors"
              >
                <ArrowLeft size={24} />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white p-2 rounded-full bg-black bg-opacity-50 hover:bg-opacity-70 transition-colors"
              >
                <ArrowRight size={24} />
              </button>
              
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {hotel.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`w-3 h-3 rounded-full ${
                      index === activeImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg shadow-xl max-w-lg w-full overflow-hidden"
            >
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-semibold">Complete Your Booking</h3>
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="text-neutral-500 hover:text-neutral-700"
                >
                  <X size={20} />
                </button>
              </div>
              
              {bookingSuccess ? (
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-success-50 text-success-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={32} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Booking Confirmed!</h3>
                  <p className="text-neutral-600 mb-6">
                    Your reservation has been successfully processed. Redirecting to your bookings...
                  </p>
                </div>
              ) : (
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="font-medium mb-2">Booking Details</h4>
                    <p className="text-neutral-700">
                      <span className="font-semibold">{selectedRoom?.name}</span> at {hotel.name}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">
                        Check-in Date
                      </label>
                      <input
                        type="date"
                        value={format(checkIn, 'yyyy-MM-dd')}
                        onChange={(e) => setCheckIn(new Date(e.target.value))}
                        min={format(new Date(), 'yyyy-MM-dd')}
                        className="block w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">
                        Check-out Date
                      </label>
                      <input
                        type="date"
                        value={format(checkOut, 'yyyy-MM-dd')}
                        onChange={(e) => setCheckOut(new Date(e.target.value))}
                        min={format(addDays(checkIn, 1), 'yyyy-MM-dd')}
                        className="block w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      Number of Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="block w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    >
                      {Array.from({ length: selectedRoom?.capacity || 1 }, (_, i) => i + 1).map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="border-t border-b py-4 mb-6">
                    <h4 className="font-medium mb-3">Price Details</h4>
                    <div className="flex justify-between mb-2">
                      <span className="text-neutral-600">
                        ${selectedRoom?.price} x {differenceInDays(checkOut, checkIn)} nights
                      </span>
                      <span>${calculateTotalPrice()}</span>
                    </div>
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-primary-700">${calculateTotalPrice()}</span>
                    </div>
                  </div>
                  
                  <Button
                    type="button"
                    fullWidth
                    loading={isBooking}
                    onClick={handleBookingSubmit}
                  >
                    Confirm Booking
                  </Button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default HotelDetailPage;