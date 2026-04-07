# MedConsult - React Native Components Documentation

## Quick Start

### Installation

```bash
cd my-app

# Install Stripe and required dependencies
npm install @stripe/stripe-react-native stripe @react-native-community/hooks

# Or with Yarn
yarn add @stripe/stripe-react-native stripe @react-native-community/hooks
```

### Run the App

```bash
# Start Expo development server
npm start

# Choose platform:
# i - iOS Simulator
# a - Android Emulator
# j - Debugger
# r - Reload
```

## Component Overview

### AppNavigator (Main Entry Point)

**File**: `app/AppNavigator.tsx`

The main navigation component that manages the entire app flow.

**State Management**:
- `isAuthenticated` - User login status
- `selectedDoctor` - Currently selected doctor
- `paymentCompleted` - Payment status

**Flow**:
```
Auth Screen
    ↓ (on login)
Booking Screen
    ↓ (on doctor select)
Payment Screen
    ↓ (on payment success)
Back to Booking Screen
```

**Example Usage**:
```tsx
import AppNavigator from './AppNavigator';

export default function RootLayout() {
  return <AppNavigator />;
}
```

---

### AuthScreen Component

**File**: `app/screens/AuthScreen.tsx`

Handles user authentication with login and signup modes.

**Props**:
```tsx
interface AuthScreenProps {
  onSuccess: () => void;
}
```

**Features**:
- Toggle between Login and Sign Up modes
- Email and password validation
- Full name field for signup
- Social login buttons (UI placeholder)
- Error handling with alerts

**State**:
```tsx
const [isLogin, setIsLogin] = useState(true);
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [fullName, setFullName] = useState('');
const [loading, setLoading] = useState(false);
```

**Validation Example**:
```tsx
const handleAuth = async () => {
  if (!email || !password) {
    Alert.alert('Error', 'Please fill in all fields');
    return;
  }
  // Process authentication
};
```

---

### BookingScreen Component

**File**: `app/screens/BookingScreen.tsx`

Displays available doctors with filtering and search capabilities.

**Props**:
```tsx
interface BookingScreenProps {
  onSelectDoctor: (doctor: Doctor) => void;
  onLogout: () => void;
}
```

**Data Structure**:
```tsx
interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  availability: 'available' | 'tomorrow';
  avatar: string;
}
```

**Features**:
- Doctor search by name or specialty
- Filter by medical specialty
- Doctor cards with details
- Availability badges
- Rating display
- Bottom navigation bar

**Sample Doctor Data**:
```tsx
const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Karim Mansouri',
    specialty: 'Cardiologist',
    experience: 14,
    rating: 4.9,
    availability: 'available',
    avatar: '👨‍⚕️',
  },
  // ... more doctors
];
```

**Filtering Logic**:
```tsx
const filteredDoctors = doctors.filter((doctor) => {
  const matchesSearch =
    doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
  const matchesSpecialty =
    selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty;
  return matchesSearch && matchesSpecialty;
});
```

---

## PaymentScreen Component

**File**: `app/screens/PaymentScreen.tsx`

Handles payment processing with Stripe integration.

**Props**:
```tsx
interface PaymentScreenProps {
  doctor: Doctor;
  onPaymentSuccess: () => void;
  onBack: () => void;
}
```

**Features**:
- Appointment summary display
- Multiple payment methods (Card, PayPal, Apple Pay)
- Card form with validation
- Auto-formatting for card number and expiry date
- Price breakdown with discount calculation
- Security messaging
- Loading states

**Card Validation**:
```tsx
const validateCardDetails = () => {
  if (!cardNumber.replace(/\s/g, '') || 
      cardNumber.replace(/\s/g, '').length !== 16) {
    Alert.alert('Error', 'Please enter a valid card number');
    return false;
  }
  // More validations...
  return true;
};
```

**Formatting Functions**:
```tsx
// Auto-format card number with spaces
const formatCardNumber = (text: string) => {
  const cleaned = text.replace(/\D/g, '');
  const formatted = cleaned.slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
  setCardNumber(formatted);
};

// Auto-format expiry date MM/YY
const formatExpiryDate = (text: string) => {
  const cleaned = text.replace(/\D/g, '');
  if (cleaned.length >= 2) {
    const formatted = cleaned.slice(0, 2) + ' / ' + cleaned.slice(2, 4);
    setExpiryDate(formatted);
  }
};
```

**Price Calculation**:
```tsx
const consultationFee = 120;
const platformFee = 5;
const discount = 12;
const total = consultationFee + platformFee - discount; // 113
```

---

## Integration Examples

### Example 1: Integrate with Real Stripe

```tsx
// In PaymentScreen.tsx
import { useStripe, CardField } from '@stripe/stripe-react-native';

export default function PaymentScreen({ doctor, onPaymentSuccess, onBack }) {
  const { createPaymentMethod } = useStripe();

  const handlePayment = async () => {
    const { paymentMethod, error } = await createPaymentMethod({
      type: 'Card',
      card: {
        number: cardNumber.replace(/\s/g, ''),
        expMonth: parseInt(expiryMonth),
        expYear: parseInt(expiryYear),
        cvc: cvv,
      },
    });

    if (paymentMethod) {
      // Send to backend
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentMethodId: paymentMethod.id,
          amount: total * 100,
          doctorId: doctor.id,
        }),
      });

      if (response.ok) {
        onPaymentSuccess();
      }
    }
  };
}
```

### Example 2: Add Redux State Management

```tsx
// store/authSlice.ts
import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    user: null,
  },
  reducers: {
    setAuthenticated: (state, action) => {
      state.isAuthenticated = action.payload;
    },
  },
});

export default authSlice.reducer;
```

### Example 3: Add API Integration

```tsx
// services/api.ts
import axios from 'axios';

const API_BASE = 'https://api.medconsult.com';

export const authAPI = {
  login: (email: string, password: string) =>
    axios.post(`${API_BASE}/auth/login`, { email, password }),
  
  signup: (email: string, password: string, fullName: string) =>
    axios.post(`${API_BASE}/auth/signup`, { email, password, fullName }),
};

export const doctorsAPI = {
  getDoctors: () =>
    axios.get(`${API_BASE}/doctors`),
  
  getDoctor: (id: string) =>
    axios.get(`${API_BASE}/doctors/${id}`),
};

export const bookingAPI = {
  createBooking: (doctorId: string, paymentToken: string) =>
    axios.post(`${API_BASE}/bookings`, { doctorId, paymentToken }),
};
```

### Example 4: Custom Hook for API Calls

```tsx
// hooks/useDoctor.ts
import { useState, useEffect } from 'react';
import { doctorsAPI } from '../services/api';

export function useDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await doctorsAPI.getDoctors();
        setDoctors(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return { doctors, loading, error };
}

// Usage in BookingScreen
const { doctors, loading } = useDoctors();
```

---

## Styling Guidelines

All components use React Native's `StyleSheet` API:

```tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f6f1',
  },
  // ... more styles
});
```

### Color Palette

- **Primary Dark**: `#1a3c4d`
- **Primary Light**: `#8aaa94`
- **Accent Green**: `#7a9c87`
- **Background**: `#f8f6f1`
- **Text Primary**: `#e8dfc8`
- **Text Secondary**: `#7a6e60`
- **Success**: `#2d6e3e`
- **Warning**: `#8a5f1e`

### Common Spacing

- Small: `8px`
- Medium: `16px`
- Large: `24px`
- Extra Large: `32px`

---

## Testing

### Unit Test Example

```tsx
// __tests__/AuthScreen.test.tsx
import { render, screen, fireEvent } from '@testing-library/react-native';
import AuthScreen from '../screens/AuthScreen';

describe('AuthScreen', () => {
  it('should show error when email is empty', () => {
    const mockOnSuccess = jest.fn();
    render(<AuthScreen onSuccess={mockOnSuccess} />);

    const continueButton = screen.getByText('Continue');
    fireEvent.press(continueButton);

    expect(screen.getByText('Please fill in all fields')).toBeTruthy();
  });
});
```

---

## Performance Tips

1. **Memoize components** to prevent unnecessary re-renders:
   ```tsx
   const DoctorCard = React.memo(({ doctor }) => (...));
   ```

2. **Use useCallback** for callbacks:
   ```tsx
   const handleSelectDoctor = useCallback((doctor) => {
     onSelectDoctor(doctor);
   }, [onSelectDoctor]);
   ```

3. **Use FlatList** for long lists:
   ```tsx
   <FlatList
     data={filteredDoctors}
     renderItem={({ item }) => <DoctorCard doctor={item} />}
     keyExtractor={(item) => item.id}
   />
   ```

---

## Troubleshooting

### TextInput not working
- Ensure it has both `value` and `onChangeText` props
- Check placeholder color visibility

### Navigation not working
- Verify `onSuccess` callback is properly passed
- Check state updates in parent component

### Stripe not initializing
- Confirm publishable key in `.env` file
- Restart Expo server after `env` changes

### Performance issues
- Use React DevTools Profiler
- Check for unnecessary re-renders
- Profile bundle size with `expo-optimize`

---

## Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [Stripe React Native](https://stripe.dev/docs/stripe-js/react-native)
- [StyleSheet API](https://reactnative.dev/docs/stylesheet)

---

**Last Updated**: April 2026  
**Version**: 1.0.0  
**Status**: Production Ready (Frontend)
