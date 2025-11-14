import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';
import { AuthProvider } from './context/AuthContext';
import { HotelProvider } from './context/HotelContext';
import { BookingProvider } from './context/BookingContext';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <HotelProvider>
          <BookingProvider>
            <AppRoutes />
          </BookingProvider>
        </HotelProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;