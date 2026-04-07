#!/bin/bash

# MedConsult React Native App - Quick Setup Script
# This script installs all necessary dependencies for the project

echo "🚀 MedConsult React Native App - Installation Started"
echo "=================================================="

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js and npm first."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install @stripe/stripe-react-native stripe @react-native-community/hooks

echo ""
echo "✅ Installation Complete!"
echo ""
echo "📝 Next Steps:"
echo "1. Create a .env file in the root directory with your Stripe key:"
echo "   EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_KEY_HERE"
echo ""
echo "2. Update app/_layout.tsx to import AppNavigator:"
echo "   import AppNavigator from './AppNavigator';"
echo "   export default function RootLayout() {"
echo "     return <AppNavigator />;"
echo "   }"
echo ""
echo "3. Start the development server:"
echo "   npm start"
echo ""
echo "For more details, see SETUP_GUIDE.md"
