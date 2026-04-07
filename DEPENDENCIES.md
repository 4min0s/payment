# Package.json Dependencies Update

## Current Status

Your project already has an Expo setup. You just need to add the Stripe packages.

## Installation Command (Easiest)

Run this command in your project root:

```bash
npm install @stripe/stripe-react-native stripe @react-native-community/hooks
```

Or with Yarn:

```bash
yarn add @stripe/stripe-react-native stripe @react-native-community/hooks
```

## What Gets Added

After running the above command, your `package.json` will have these new dependencies:

```json
{
  "dependencies": {
    "@stripe/stripe-react-native": "^0.72.0",
    "stripe": "^14.0.0",
    "@react-native-community/hooks": "^2.8.0",
    // ... existing dependencies
  }
}
```

## Verify Installation

After installation, check that these appear in `node_modules/`:

```bash
ls node_modules/@stripe/
ls node_modules/stripe
ls node_modules/@react-native-community/
```

## Alternative: Manual Installation

If you prefer to add packages manually:

1. Open `package.json`
2. Find the `"dependencies"` section
3. Add these lines:

```json
"dependencies": {
  "@stripe/stripe-react-native": "^0.72.0",
  "stripe": "^14.0.0",
  "@react-native-community/hooks": "^2.8.0",
  // ... keep your existing dependencies
}
```

4. Save the file
5. Run: `npm install`

## Environment Setup

After installing packages, create a `.env` file in your root directory:

```bash
# .env
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_PUBLISHABLE_KEY_HERE
```

Replace `pk_test_YOUR_PUBLISHABLE_KEY_HERE` with your actual Stripe publishable key from:
https://dashboard.stripe.com/apikeys

## Verify Setup

Test that everything is installed correctly:

```bash
# This should print the Stripe version
npm list stripe

# This should not show any errors
npm ls @stripe/stripe-react-native
```

## Next Steps

1. **Create `.env` file** with your Stripe key (see above)
2. **Update `app/_layout.tsx`** to use AppNavigator:

```tsx
import React from 'react';
import AppNavigator from './AppNavigator';

export default function RootLayout() {
  return <AppNavigator />;
}
```

3. **Start the app**:

```bash
npm start
```

4. **Test on simulator/device**:
   - Press `i` for iOS
   - Press `a` for Android

## Troubleshooting

### Issue: "Cannot find module '@stripe/stripe-react-native'"

**Solution**:
```bash
npm install @stripe/stripe-react-native
npm start --reset-cache
```

### Issue: "Module not found: stripe"

**Solution**:
```bash
npm install stripe
npm start --reset-cache
```

### Issue: "Expected environment variable EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY"

**Solution**:
1. Create `.env` file in root directory
2. Add: `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...`
3. Restart Expo: Press `Ctrl+C` and run `npm start` again

### Issue: Dependencies installed but app still errors

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start --reset-cache
```

## Version Requirements

The installed packages have these requirements:

- **Node.js**: 16.x or higher (check with `node --version`)
- **npm**: 8.x or higher (check with `npm --version`)
- **React Native**: 0.68+ (comes with Expo)
- **Expo**: 47+ (your project should have this)

## Size Impact

Adding these packages increases your bundle size by:
- `@stripe/stripe-react-native`: ~150KB
- `stripe`: ~300KB
- `@react-native-community/hooks`: ~50KB

**Total addition**: ~500KB (manageable)

## Security Notes

⚠️ **Important**: 
- **Never commit** your `.env` file to version control
- **Never expose** your secret keys (only use publishable keys)
- **Generate new keys** for production use

Add `.env` to your `.gitignore`:

```bash
# .gitignore
.env
.env.local
.env.*.local
```

## Development vs Production

### Development
```
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51234567890abcdef
```

### Production (After you go live)
```
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_51234567890abcdef
```

Get your production key from: https://dashboard.stripe.com/apikeys

## Confirmation Checklist

After installation, verify:

- [ ] `npm install` completed without errors
- [ ] `.env` file created with Stripe key
- [ ] `@stripe/stripe-react-native` in `node_modules/`
- [ ] `stripe` in `node_modules/`
- [ ] `app/AppNavigator.tsx` exists
- [ ] `app/screens/AuthScreen.tsx` exists
- [ ] `app/screens/BookingScreen.tsx` exists
- [ ] `app/screens/PaymentScreen.tsx` exists
- [ ] `npm start` runs without module errors

## Quick Start After Installation

```bash
# 1. Install dependencies
npm install @stripe/stripe-react-native stripe @react-native-community/hooks

# 2. Create .env file with your Stripe key
echo "EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_KEY" > .env

# 3. Start the app
npm start

# 4. Choose platform (i or a)
```

That's it! Your app should now run with all screens and Stripe integration ready.

## Additional Helpful Resources

- [Stripe React Native Docs](https://stripe.dev/docs/stripe-js/react-native)
- [Expo Environment Variables](https://docs.expo.dev/build-reference/variables/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Stripe Dashboard](https://dashboard.stripe.com/)

---

If you have any issues during installation, check the "Troubleshooting" section above or see SETUP_GUIDE.md for more detailed help.

**Last Updated**: April 2026
