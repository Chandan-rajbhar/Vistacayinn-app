import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import { FavoritesProvider } from './context/FavoritesContext';
import AppRoutes from './routes/AppRoutes';
import Splash from './pages/Splash';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <BrowserRouter>
      <AuthProvider>
        <FavoritesProvider>
          <BookingProvider>
            {showSplash ? (
              <Splash onComplete={() => setShowSplash(false)} />
            ) : (
              <AppRoutes />
            )}
          </BookingProvider>
        </FavoritesProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
