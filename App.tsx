import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import Login from './Screens/Login';
import AdminScreen from './Screens/AdminScreen';
import CustomerScreen from './Screens/CustomerScreen';
import ConfirmationScreen from './Screens/ConfirmationScreen';

// Define a type for the car objects
interface Car {
  make: string;
  model: string;
  cost: number;
  image: string; // <-- ADDED image property
}

// Define a type for the booking details
interface Booking {
  make: string;
  model: string;
  days: number;
  totalCost: number;
  image: string; // <-- ADDED image property
}

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [cars, setCars] = useState<Car[]>([]);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);

  const handleLogin = (role: string) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  const handleAddCar = (newCar: Car) => {
    // Add some default cars for testing if needed
    if (cars.length === 0) {
      setCars([
        { make: 'Toyota', model: 'Corolla', cost: 350, image: 'https://images.unsplash.com/photo-1594248479761-e0c242c140df?fit=crop&w=400&q=80' },
        { make: 'BMW', model: '3 Series', cost: 700, image: 'https://images.unsplash.com/photo-1568605114755-4c9f13d8d6f0?fit=crop&w=400&q=80' },
      ]);
    }
    setCars(prevCars => [...prevCars, newCar]);
  };

  const handleBookCar = (booking: Booking) => {
    setCurrentBooking(booking);
  };

  const renderScreen = () => {
    if (!isLoggedIn) {
      // NOTE: Login component remains the same, but it should be a .js file
      return <Login onLogin={handleLogin} />;
    }
    if (userRole === 'admin') {
      return <AdminScreen onAddCar={handleAddCar} />;
    }
    if (userRole === 'customer') {
      if (currentBooking) {
        return <ConfirmationScreen bookingDetails={currentBooking} />;
      }
      return <CustomerScreen cars={cars} onBookCar={handleBookCar} />;
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderScreen()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default App;