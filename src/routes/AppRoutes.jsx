import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Splash from '../pages/Splash';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import ForgotPassword from '../pages/ForgotPassword';
import Home from '../pages/Home';
import Explore from '../pages/Explore';
import PropertyDetails from '../pages/PropertyDetails';
import Booking from '../pages/Booking';
import BookingConfirmation from '../pages/BookingConfirmation';
import MyBookings from '../pages/MyBookings';
import BookingDetails from '../pages/BookingDetails';
import Favorites from '../pages/Favorites';
import Notifications from '../pages/Notifications';
import Profile from '../pages/Profile';
import EditProfile from '../pages/EditProfile';
import ContactUs from '../pages/ContactUs';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/home" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/property/:id" element={<PropertyDetails />} />
      <Route path="/booking/:id" element={<Booking />} />
      <Route path="/booking-confirmation" element={<BookingConfirmation />} />
      <Route path="/bookings" element={<MyBookings />} />
      <Route path="/bookings/:id" element={<BookingDetails />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/edit-profile" element={<EditProfile />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
