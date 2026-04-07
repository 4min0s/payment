import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  availability: 'available' | 'tomorrow';
  avatar: string;
}

interface PaymentScreenProps {
  doctor: Doctor;
  onProceedToConfirmation: (data: {
    cardNumber: string;
    cardholderName: string;
    expiryDate: string;
    cvv: string;
    paymentMethod: 'card' | 'paypal' | 'apple';
  }) => void;
  onBack: () => void;
}

export default function PaymentScreen({
  doctor,
  onProceedToConfirmation,
  onBack,
}: PaymentScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [loading, setLoading] = useState(false);

  const consultationFee = 120;
  const platformFee = 5;
  const discount = 12;
  const total = consultationFee + platformFee - discount;

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    const formatted = cleaned.slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  const formatExpiryDate = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      const formatted =
        cleaned.slice(0, 2) + ' / ' + cleaned.slice(2, 4);
      setExpiryDate(formatted);
    } else {
      setExpiryDate(cleaned);
    }
  };

  const validateCardDetails = () => {
    if (!cardNumber.replace(/\s/g, '') || cardNumber.replace(/\s/g, '').length !== 16) {
      Alert.alert('Error', 'Please enter a valid card number');
      return false;
    }
    if (!cardholderName.trim()) {
      Alert.alert('Error', 'Please enter cardholder name');
      return false;
    }
    if (!expiryDate.replace(/\D/g, '') || expiryDate.replace(/\D/g, '').length !== 4) {
      Alert.alert('Error', 'Please enter valid expiry date (MM/YY)');
      return false;
    }
    if (!cvv || cvv.length !== 3) {
      Alert.alert('Error', 'Please enter valid CVV (3 digits)');
      return false;
    }
    return true;
  };

  const handlePayment = async () => {
    if (paymentMethod === 'card' && !validateCardDetails()) {
      return;
    }

    setLoading(true);
    try {
      // Validate form before proceeding
      if (paymentMethod === 'card') {
        if (!cardNumber || !cardholderName || !expiryDate || !cvv) {
          Alert.alert('Error', 'Please fill in all payment fields');
          setLoading(false);
          return;
        }
      }

      // Proceed to confirmation screen with payment data
      onProceedToConfirmation({
        cardNumber,
        cardholderName,
        expiryDate,
        cvv,
        paymentMethod: paymentMethod as 'card' | 'paypal' | 'apple',
      });
    } catch (error) {
      Alert.alert('Error', 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Confirm & Pay</Text>
          <Text style={styles.headerSubtitle}>
            Secure checkout for your appointment
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Appointment Summary */}
        <View style={styles.appointmentSummary}>
          <View
            style={[
              styles.summaryAvatar,
              {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            ]}
          >
            <Text style={styles.summaryAvatarText}>{doctor.avatar}</Text>
          </View>

          <View style={styles.summaryInfo}>
            <Text style={styles.summaryDoctorName}>{doctor.name}</Text>
            <Text style={styles.summaryDoctorSpec}>{doctor.specialty}</Text>

            <View style={styles.appointmentChips}>
              <View style={styles.chip}>
                <Text style={styles.chipText}>📅 Apr 10, 2026</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>🕑 10:30 AM</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>📹 Video</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Payment Method Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment method</Text>

          <View style={styles.methodButtonsRow}>
            <TouchableOpacity
              style={[
                styles.methodButton,
                paymentMethod === 'card' && styles.methodButtonActive,
              ]}
              onPress={() => setPaymentMethod('card')}
            >
              <Text
                style={[
                  styles.methodButtonText,
                  paymentMethod === 'card' && styles.methodButtonTextActive,
                ]}
              >
                Credit card
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.methodButton,
                paymentMethod === 'paypal' && styles.methodButtonActive,
              ]}
              onPress={() => setPaymentMethod('paypal')}
            >
              <Text
                style={[
                  styles.methodButtonText,
                  paymentMethod === 'paypal' && styles.methodButtonTextActive,
                ]}
              >
                PayPal
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.methodButton,
                paymentMethod === 'applepay' && styles.methodButtonActive,
              ]}
              onPress={() => setPaymentMethod('applepay')}
            >
              <Text
                style={[
                  styles.methodButtonText,
                  paymentMethod === 'applepay' && styles.methodButtonTextActive,
                ]}
              >
                Apple Pay
              </Text>
            </TouchableOpacity>
          </View>

          {paymentMethod === 'card' && (
            <>
              <TextInput
                style={styles.cardInput}
                placeholder="Card number"
                placeholderTextColor="#b8a898"
                keyboardType="numeric"
                value={cardNumber}
                onChangeText={formatCardNumber}
                maxLength={19}
              />

              <TextInput
                style={styles.cardInput}
                placeholder="Cardholder name"
                placeholderTextColor="#b8a898"
                value={cardholderName}
                onChangeText={setCardholderName}
              />

              <View style={styles.cardInputRow}>
                <TextInput
                  style={[styles.cardInput, styles.cardInputSmall]}
                  placeholder="MM / YY"
                  placeholderTextColor="#b8a898"
                  keyboardType="numeric"
                  value={expiryDate}
                  onChangeText={formatExpiryDate}
                  maxLength={7}
                />

                <TextInput
                  style={[styles.cardInput, styles.cardInputSmall]}
                  placeholder="CVV"
                  placeholderTextColor="#b8a898"
                  keyboardType="numeric"
                  secureTextEntry
                  value={cvv}
                  onChangeText={(text) => setCvv(text.replace(/\D/g, '').slice(0, 3))}
                  maxLength={3}
                />
              </View>
            </>
          )}

          {paymentMethod === 'paypal' && (
            <Text style={styles.paymentNote}>
              You will be redirected to PayPal to complete your payment
            </Text>
          )}

          {paymentMethod === 'applepay' && (
            <Text style={styles.paymentNote}>
              Click pay to authenticate with Apple Pay
            </Text>
          )}
        </View>

        {/* Order Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order summary</Text>

          <View style={styles.priceBreakdown}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Consultation fee</Text>
              <Text style={styles.priceValue}>{consultationFee} TND</Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Platform fee</Text>
              <Text style={styles.priceValue}>{platformFee} TND</Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Discount (–10%)</Text>
              <Text style={[styles.priceValue, styles.discountValue]}>
                –{discount} TND
              </Text>
            </View>

            <View style={[styles.priceRow, styles.priceRowTotal]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{total} TND</Text>
            </View>
          </View>
        </View>

        {/* Pay Button */}
        <TouchableOpacity
          style={[styles.payButton, loading && styles.payButtonDisabled]}
          onPress={handlePayment}
          disabled={loading}
        >
          {loading ? (
            <>
              <ActivityIndicator color="#1a3c4d" size="small" />
              <Text style={styles.payButtonText}>Processing...</Text>
            </>
          ) : (
            <>
              <Text style={styles.payButtonLock}>�</Text>
              <Text style={styles.payButtonText}>Review Order</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Security Note */}
        <Text style={styles.securityNote}>
          Payments are encrypted & secure via Stripe
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f6f1',
  },
  header: {
    backgroundColor: '#1a3c4d',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 28,
  },
  backButton: {
    marginBottom: 16,
  },
  backButtonText: {
    fontSize: 12,
    color: '#8aaa94',
    fontWeight: '500',
  },
  headerContent: {},
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 4,
    fontFamily: 'serif',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#8aaa94',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
  },
  appointmentSummary: {
    backgroundColor: '#1a3c4d',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 14,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  summaryAvatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  summaryAvatarText: {
    fontSize: 20,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryDoctorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 2,
  },
  summaryDoctorSpec: {
    fontSize: 12,
    color: '#8aaa94',
    marginBottom: 8,
  },
  appointmentChips: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  chipText: {
    fontSize: 11,
    color: '#d4c9b8',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 16,
    borderWidth: 0.5,
    borderColor: '#e8e2d8',
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a2e1a',
    marginBottom: 14,
  },
  methodButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  methodButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#d4c9b8',
    backgroundColor: '#f8f6f1',
    alignItems: 'center',
  },
  methodButtonActive: {
    backgroundColor: '#1a3c4d',
    borderColor: '#1a3c4d',
  },
  methodButtonText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#6b5e50',
  },
  methodButtonTextActive: {
    color: '#e8dfc8',
  },
  cardInput: {
    backgroundColor: '#f8f6f1',
    borderWidth: 0.5,
    borderColor: '#d4c9b8',
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 14,
    fontSize: 13,
    color: '#2c2520',
    marginBottom: 10,
    fontFamily: 'System',
  },
  cardInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  cardInputSmall: {
    flex: 1,
  },
  paymentNote: {
    fontSize: 12,
    color: '#7a6e60',
    fontStyle: 'italic',
    marginTop: 8,
  },
  priceBreakdown: {
    borderTopWidth: 0.5,
    borderTopColor: '#ede8df',
    paddingTop: 14,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 13,
    color: '#7a6e60',
  },
  priceValue: {
    fontSize: 13,
    color: '#7a6e60',
  },
  discountValue: {
    color: '#2d6e3e',
  },
  priceRowTotal: {
    borderTopWidth: 0.5,
    borderTopColor: '#ede8df',
    paddingTop: 8,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a2e1a',
  },
  totalValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a2e1a',
  },
  payButton: {
    backgroundColor: '#7a9c87',
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  payButtonDisabled: {
    opacity: 0.6,
  },
  payButtonLock: {
    fontSize: 16,
  },
  payButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1a3c4d',
  },
  securityNote: {
    textAlign: 'center',
    fontSize: 11,
    color: '#b8a898',
    marginTop: 12,
    paddingBottom: 24,
  },
});
