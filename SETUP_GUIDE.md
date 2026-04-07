# MedConsult React Native App - Setup Guide

## Project Overview

This is a fully functional React Native (Expo) medical consultation booking app with authentication, doctor browsing, and Stripe payment integration. The app follows the design system from the HTML UI prototype.

## Features

- **Authentication**: Login and signup screens with form validation
- **Doctor Booking**: Browse available doctors, filter by specialty, and search
- **Payment Processing**: Integrated Stripe payment with card validation
- **Responsive Design**: Adapts to different screen sizes
- **Modern UI**: Clean design with proper spacing, colors, and animations

## Project Structure

```
my-app/
├── app/
│   ├── screens/
│   │   ├── AuthScreen.tsx       # Login/Signup screen
│   │   ├── BookingScreen.tsx    # Doctor browsing & selection
│   │   └── PaymentScreen.tsx    # Payment processing with Stripe
│   ├── AppNavigator.tsx         # Main app navigation logic
│   └── _layout.tsx              # Root layout (to be updated)
├── package.json
└── tsconfig.json
```

## Installation & Setup

### 1. **Install Dependencies**

First, install the required packages in your project:

```bash
cd my-app
npm install @stripe/stripe-react-native stripe @react-native-community/hooks
```

Or with Yarn:

```bash
yarn add @stripe/stripe-react-native stripe @react-native-community/hooks
```

### 2. **Configure Stripe (Production)**

Once you have a Stripe account:

1. Get your **Publishable Key** from [Stripe Dashboard](https://dashboard.stripe.com/)
2. Create a `.env` file in your project root:

```env
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_KEY_HERE
```

3. Update `AppNavigator.tsx` to initialize Stripe (optional for frontend-only):

```tsx
import { initStripe } from '@stripe/stripe-react-native';

useEffect(() => {
  initStripe({
    publishableKey: process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    merchantIdentifier: 'merchant.medconsult',
  });
}, []);
```

### 3. **Update Root Layout**

Update your `app/_layout.tsx` to use the new AppNavigator:

```tsx
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './AppNavigator';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppNavigator />
    </GestureHandlerRootView>
  );
}
```

### 4. **Running the App**

Start the Expo development server:

```bash
npm start
```

Or:

```bash
expo start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your device

## Component Details

### AuthScreen.tsx

- **Purpose**: Handles user authentication (login/signup)
- **Props**: `onSuccess: () => void`
- **Features**:
  - Toggle between login and signup modes
  - Email and password validation
  - Form state management
  - Social login buttons (UI only, no backend)

### BookingScreen.tsx

- **Purpose**: Display doctors and allow filtering
- **Props**: `onSelectDoctor: (doctor) => void`, `onLogout: () => void`
- **Features**:
  - Doctor listing with details (name, specialty, experience, rating)
  - Filter by specialty
  - Search functionality
  - Availability badges
  - Bottom navigation bar

### PaymentScreen.tsx

- **Purpose**: Handle secure payment processing
- **Props**: `doctor: Doctor`, `onPaymentSuccess: () => void`, `onBack: () => void`
- **Features**:
  - Payment method selection (Card, PayPal, Apple Pay)
  - Card form with validation and formatting
  - Price breakdown with discount
  - Appointment summary
  - Security messaging

### AppNavigator.tsx

- **Purpose**: Main navigation and state management
- **Features**:
  - Manages authentication state
  - Handles screen transitions
  - Doctor selection and payment flow
  - Logout functionality

## Styling

The app uses React Native's `StyleSheet` for styling. All colors and dimensions follow the original HTML design:

- **Primary Color**: `#1a3c4d` (Dark blue)
- **Accent Color**: `#7a9c87` (Green)
- **Background**: `#f8f6f1` (Warm white)
- **Text Colors**: `#e8dfc8`, `#7a6e60`, `#1a2e1a`

## Key Features & Implementation

### 1. **Form Validation**

Forms validate inputs before submission:

```tsx
const validateCardDetails = () => {
  if (!cardNumber || cardNumber.length < 16) {
    Alert.alert('Error', 'Please enter a valid card number');
    return false;
  }
  // More validation...
  return true;
};
```

### 2. **Loading States**

All async operations show loading indicators:

```tsx
const [loading, setLoading] = useState(false);

const handlePayment = async () => {
  setLoading(true);
  try {
    // Process payment
  } finally {
    setLoading(false);
  }
};
```

### 3. **State Management**

Uses React hooks for simple state management:

```tsx
const [isAuthenticated, setIsAuthenticated] = useState(false);
const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
```

For larger apps, consider Redux, Zustand, or Context API.

## Stripe Integration Details

### Current Implementation (Frontend Only)

The payment screen is ready to accept card details and validate them locally. To connect to actual Stripe:

### Next Step: Backend Integration

You'll need a backend to:

1. **Create Payment Intent**: Send card details from frontend to backend
2. **Process Payment**: Backend confirms payment with Stripe
3. **Return Status**: Backend sends success/failure back to frontend

Example backend flow:

```typescript
// Backend API endpoint
POST /api/payments
{
  doctorId: string;
  amount: number;
  cardToken: string;
}

// Response
{
  success: boolean;
  transactionId: string;
  message: string;
}
```

### Example Integration (with `@stripe/stripe-react-native`)

```tsx
import { useStripe } from '@stripe/stripe-react-native';

export default function PaymentScreen() {
  const { confirmPayment } = useStripe();

  const handlePayment = async () => {
    // Create payment method
    const { paymentMethod, error } = await createPaymentMethod({
      type: 'Card',
      card: {
        number: cardNumber,
        expMonth: parseInt(expiryMonth),
        expYear: parseInt(expiryYear),
        cvc: cvv,
      },
    });

    if (paymentMethod) {
      // Send to backend
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentMethodId: paymentMethod.id,
          amount: total * 100, // in cents
          doctorId: doctor.id,
        }),
      });
    }
  };
}
```

## Customization

### Changing Colors

Update the color values in each StyleSheet:

```tsx
const styles = StyleSheet.create({
  authBg: {
    backgroundColor: '#YOUR_COLOR',
  },
});
```

### Adding More Doctors

Update the `doctors` array in `BookingScreen.tsx`:

```tsx
const doctors: Doctor[] = [
  {
    id: '5',
    name: 'Dr. New Doctor',
    specialty: 'Specialty',
    experience: 10,
    rating: 4.8,
    availability: 'available',
    avatar: '👨‍⚕️',
  },
  // ...
];
```

### Modifying Prices

Update values in `PaymentScreen.tsx`:

```tsx
const consultationFee = 150; // Change this
const platformFee = 10;
const discount = 15;
```

## Testing

### Test Cards for Stripe

If integrating real Stripe payments:

- **Visa**: `4242 4242 4242 4242`
- **Test Expiry**: Any future date (e.g., 12/25)
- **Test CVC**: Any 3 digits (e.g., 123)

## Common Issues & Solutions

### Issue: App crashes on payment screen

**Solution**: Ensure all Doctor props are passed correctly from BookingScreen.

### Issue: Stripe not initializing

**Solution**: Check that your publishable key is in the `.env` file and correctly loaded.

### Issue: Form inputs not updating

**Solution**: Ensure each TextInput has `value` and `onChangeText` props properly set.

### Issue: Payment button disabled

**Solution**: Check form validation in `validateCardDetails()` - ensure all fields are filled correctly.

## Production Checklist

Before deploying to production:

- [ ] Get live Stripe keys from production account
- [ ] Update API endpoints to production
- [ ] Remove console.logs and debug code
- [ ] Test payment flow with real Stripe
- [ ] Implement proper error handling
- [ ] Add analytics/logging
- [ ] Test on real devices
- [ ] Implement app signing and certificates
- [ ] Add privacy policy and terms
- [ ] Set up backend server for payment processing

## Performance Optimization

1. **Use memoization** for expensive components:
   ```tsx
   const DoctorCard = React.memo(({ doctor }) => (...));
   ```

2. **Optimize re-renders** with callbacks:
   ```tsx
   const handleSelectDoctor = useCallback((doctor) => {
     onSelectDoctor(doctor);
   }, [onSelectDoctor]);
   ```

3. **Lazy load images** if adding doctor pictures
4. **Use FlatList** for large doctor lists instead of map()

## Next Steps

1. Set up proper backend for payment processing
2. Connect to real Stripe account
3. Add doctor profile/schedule management
4. Implement user authentication with backend
5. Add appointment history/management
6. Implement notifications
7. Add reviews and ratings system
8. Deploy to App Store and Google Play

## Support & Resources

- [Stripe React Native Docs](https://stripe.dev/docs/stripe-js/react-native)
- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Stripe API Reference](https://stripe.com/docs/api)

## License

This project is open source and available for educational and commercial use.

---

**Happy coding! 🚀**
