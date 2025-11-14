import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, AlertCircle, Check, X } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { Booking } from '../types';

const BookingsPage: React.FC = () => {
  const { getUserBookings, cancelBooking, isLoading } = useBooking();
  const { isAuthenticated } = useAuth();
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  
  const bookings = getUserBookings();

  const handleCancelClick = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowConfirm(true);
  };

  const confirmCancel = async () => {
    if (!selectedBooking) return;
    
    setCancellingId(selectedBooking.id);
    const success = await cancelBooking(selectedBooking.id);
    setCancellingId(null);
    
    if (success) {
      setShowConfirm(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success-50 text-success-700';
      case 'pending':
        return 'bg-warning-50 text-warning-700';
      case 'cancelled':
        return 'bg-error-50 text-error-700';
      default:
        return 'bg-neutral-50 text-neutral-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Check size={16} className="mr-1" />;
      case 'pending':
        return <Clock size={16} className="mr-1" />;
      case 'cancelled':
        return <X size={16} className="mr-1" />;
      default:
        return <AlertCircle size={16} className="mr-1" />;
    }
  };

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="min-h-screen bg-neutral-50 py-12">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="max-w-md mx-auto">
                <h1 className="text-2xl font-semibold mb-4">Please Sign In</h1>
                <p className="text-neutral-600 mb-8">You need to be logged in to view your bookings.</p>
                <Link to="/login">
                  <Button>Sign In</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-neutral-50 py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-playfair font-bold mb-2">My Bookings</h1>
            <p className="text-neutral-600">Manage your upcoming and past reservations</p>
          </motion.div>
          
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse p-0">
                  <div className="p-6">
                    <div className="h-6 bg-neutral-200 rounded w-1/3 mb-4"></div>
                    <div className="h-4 bg-neutral-200 rounded w-1/2 mb-2"></div>
                    <div className="h-4 bg-neutral-200 rounded w-2/3 mb-6"></div>
                    <div className="flex justify-between">
                      <div className="h-8 bg-neutral-200 rounded w-24"></div>
                      <div className="h-8 bg-neutral-200 rounded w-24"></div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card padding="none" hoverable>
                    <div className="p-6">
                      <div className="flex flex-wrap justify-between items-start mb-4">
                        <div>
                          <h2 className="text-xl font-semibold">{booking.hotelName}</h2>
                          <div className="flex items-center text-neutral-600 mt-1">
                            <MapPin size={16} className="mr-1" />
                            <span className="text-sm">{booking.hotelName}</span>
                          </div>
                        </div>
                        <div className={`flex items-center px-3 py-1 rounded-full text-sm ${getStatusColor(booking.status)}`}>
                          {getStatusIcon(booking.status)}
                          <span className="capitalize">{booking.status}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div>
                          <div className="text-sm text-neutral-500 mb-1">Room Type</div>
                          <div className="font-medium">{booking.roomName}</div>
                        </div>
                        <div>
                          <div className="text-sm text-neutral-500 mb-1">Stay Dates</div>
                          <div className="font-medium flex items-center">
                            <Calendar size={16} className="mr-1 text-neutral-400" />
                            {booking.checkIn} to {booking.checkOut}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-neutral-500 mb-1">Guests</div>
                          <div className="font-medium">{booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row justify-between items-center pt-4 border-t">
                        <div className="mb-4 sm:mb-0">
                          <div className="text-sm text-neutral-500">Total Price</div>
                          <div className="text-xl font-semibold text-primary-700">${booking.totalPrice}</div>
                        </div>
                        <div className="flex space-x-3">
                          <Link to={`/hotel/${booking.hotelId}`}>
                            <Button variant="outline" size="sm">
                              View Hotel
                            </Button>
                          </Link>
                          {booking.status === 'confirmed' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleCancelClick(booking)}
                              loading={cancellingId === booking.id}
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-12"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-neutral-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              <h2 className="text-xl font-semibold mb-2">No Bookings Found</h2>
              <p className="text-neutral-600 mb-6">You haven't made any bookings yet. Start exploring our hotels!</p>
              <Link to="/hotels">
                <Button variant="outline">Browse Hotels</Button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
      
      {/* Cancel Confirmation Modal */}
      {showConfirm && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">Cancel Booking</h3>
            <p className="mb-6">
              Are you sure you want to cancel your booking at <span className="font-semibold">{selectedBooking.hotelName}</span> on {selectedBooking.checkIn}?
            </p>
            <div className="flex space-x-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowConfirm(false)}
              >
                Keep Booking
              </Button>
              <Button
                variant="outline"
                onClick={confirmCancel}
                loading={cancellingId === selectedBooking.id}
              >
                Yes, Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default BookingsPage;