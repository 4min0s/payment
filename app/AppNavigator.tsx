import React, { useState } from 'react';
import {
  SafeAreaView,
  Alert,
} from 'react-native';
import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import BookingScreen from './screens/BookingScreen';
import ProfileScreen from './screens/ProfileScreen';
import PaymentScreen from './screens/PaymentScreen';
import PaymentConfirmationScreen from './screens/PaymentConfirmationScreen';
import PaymentSuccessScreen from './screens/PaymentSuccessScreen';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  availability: 'available' | 'tomorrow';
  avatar: string;
}

type AppScreen = 'home' | 'booking' | 'profile';
type PaymentStep = 'form' | 'confirmation' | 'success';

interface PaymentData {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
  paymentMethod: 'card' | 'paypal' | 'apple';
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [paymentStep, setPaymentStep] = useState<PaymentStep>('form');
  const [paymentData, setPaymentData] = useState<PaymentData>({
    cardNumber: '',
    cardholderName: '',
    expiryDate: '',
    cvv: '',
    paymentMethod: 'card',
  });

  const handleAuthSuccess = (user: string) => {
    setUsername(user);
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const handleSelectDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setPaymentStep('form');
  };

  const handleProceedToConfirmation = (data: PaymentData) => {
    setPaymentData(data);
    setPaymentStep('confirmation');
  };

  const handleConfirmPayment = () => {
    setPaymentStep('success');
  };

  const handleEditPayment = () => {
    setPaymentStep('form');
  };

  const handlePaymentSuccess = () => {
    // Reset payment flow and return to home
    setSelectedDoctor(null);
    setPaymentStep('form');
    setPaymentData({
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: '',
      paymentMethod: 'card',
    });
    setCurrentScreen('home');
  };

  const handleBack = () => {
    setSelectedDoctor(null);
    setPaymentStep('form');
    setPaymentData({
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: '',
      paymentMethod: 'card',
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setCurrentScreen('home');
    setSelectedDoctor(null);
  };

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <AuthScreen onSuccess={handleAuthSuccess} />
      </SafeAreaView>
    );
  }

  if (selectedDoctor) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        {paymentStep === 'form' && (
          <PaymentScreen
            doctor={selectedDoctor}
            onProceedToConfirmation={handleProceedToConfirmation}
            onBack={handleBack}
          />
        )}
        {paymentStep === 'confirmation' && (
          <PaymentConfirmationScreen
            doctor={selectedDoctor}
            cardNumber={paymentData.cardNumber}
            cardholderName={paymentData.cardholderName}
            expiryDate={paymentData.expiryDate}
            paymentMethod={paymentData.paymentMethod}
            onConfirm={handleConfirmPayment}
            onEdit={handleEditPayment}
          />
        )}
        {paymentStep === 'success' && (
          <PaymentSuccessScreen
            doctor={selectedDoctor}
            onDone={handlePaymentSuccess}
          />
        )}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {currentScreen === 'home' && (
        <HomeScreen 
          username={username} 
          onNavigateToBooking={() => setCurrentScreen('booking')}
          onNavigateToProfile={() => setCurrentScreen('profile')}
        />
      )}
      {currentScreen === 'booking' && (
        <BookingScreen
          onSelectDoctor={handleSelectDoctor}
          onLogout={handleLogout}
          onNavigateHome={() => setCurrentScreen('home')}
          onNavigateProfile={() => setCurrentScreen('profile')}
        />
      )}
      {currentScreen === 'profile' && (
        <ProfileScreen 
          username={username} 
          onLogout={handleLogout}
          onNavigateHome={() => setCurrentScreen('home')}
          onNavigateBooking={() => setCurrentScreen('booking')}
        />
      )}
    </SafeAreaView>
  );
}

