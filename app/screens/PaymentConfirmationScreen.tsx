import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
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

interface PaymentConfirmationScreenProps {
  doctor: Doctor;
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  paymentMethod: string;
  onConfirm: () => void;
  onEdit: () => void;
}

const consultationFee = 120;
const platformFee = 5;
const discount = 12;
const total = consultationFee + platformFee - discount;

export default function PaymentConfirmationScreen({
  doctor,
  cardNumber,
  cardholderName,
  expiryDate,
  paymentMethod,
  onConfirm,
  onEdit,
}: PaymentConfirmationScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Review Order</Text>
        <Text style={styles.headerSubtitle}>
          Please review before confirming payment
        </Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Appointment Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appointment Details</Text>
          <View style={styles.appointmentCard}>
            <View style={styles.doctorInfo}>
              <View style={styles.avatarSmall}>
                <Text style={styles.avatarEmoji}>{doctor.avatar}</Text>
              </View>
              <View style={styles.doctorDetails}>
                <Text style={styles.doctorName}>{doctor.name}</Text>
                <Text style={styles.doctorSpec}>{doctor.specialty}</Text>
              </View>
            </View>

            <View style={styles.appointmentDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>📅 Date</Text>
                <Text style={styles.detailValue}>Apr 10, 2026</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>🕑 Time</Text>
                <Text style={styles.detailValue}>10:30 AM</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>📹 Type</Text>
                <Text style={styles.detailValue}>Video Call</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>⏱️ Duration</Text>
                <Text style={styles.detailValue}>30 minutes</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Billing Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Billing Summary</Text>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Consultation Fee</Text>
              <Text style={styles.summaryValue}>{consultationFee} TND</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Platform Fee</Text>
              <Text style={styles.summaryValue}>{platformFee} TND</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount (10%)</Text>
              <Text style={[styles.summaryValue, styles.discountText]}>
                −{discount} TND
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalValue}>{total} TND</Text>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentMethodCard}>
            <View style={styles.paymentMethodIcon}>
              {paymentMethod === 'card' && <Text style={styles.icon}>💳</Text>}
              {paymentMethod === 'paypal' && <Text style={styles.icon}>🅿️</Text>}
              {paymentMethod === 'applepay' && <Text style={styles.icon}>🍎</Text>}
            </View>

            <View style={styles.paymentMethodDetails}>
              <Text style={styles.paymentMethodName}>
                {paymentMethod === 'card' && 'Credit/Debit Card'}
                {paymentMethod === 'paypal' && 'PayPal'}
                {paymentMethod === 'applepay' && 'Apple Pay'}
              </Text>

              {paymentMethod === 'card' && (
                <>
                  <Text style={styles.cardNumber}>
                    {cardNumber.slice(-4).padStart(cardNumber.length, '*')}
                  </Text>
                  <Text style={styles.cardHolder}>{cardholderName}</Text>
                </>
              )}
              {paymentMethod === 'paypal' && (
                <Text style={styles.paymentSubtext}>PayPal Account</Text>
              )}
              {paymentMethod === 'applepay' && (
                <Text style={styles.paymentSubtext}>Apple Pay Account</Text>
              )}
            </View>

            <TouchableOpacity style={styles.editButton} onPress={onEdit}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Terms */}
        <View style={styles.termsContainer}>
          <Text style={styles.termsText}>
            ✓ I agree to the{' '}
            <Text style={styles.termsLink}>Terms & Conditions</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton} onPress={onConfirm}>
          <Text style={styles.confirmButtonText}>🔒 Confirm & Pay {total} TND</Text>
        </TouchableOpacity>

        {/* Security Info */}
        <Text style={styles.securityInfo}>
          🔐 Your payment is secure and encrypted with Stripe
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    backgroundColor: '#1a3c4d',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e8dfc8',
    marginBottom: 4,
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
    paddingVertical: 24,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  appointmentCard: {
    backgroundColor: '#1a3c4d',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 14,
  },
  doctorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  avatarSmall: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarEmoji: {
    fontSize: 24,
  },
  doctorDetails: {
    flex: 1,
  },
  doctorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 2,
  },
  doctorSpec: {
    fontSize: 12,
    color: '#8aaa94',
  },
  appointmentDetails: {
    gap: 10,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#8aaa94',
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e8dfc8',
  },
  summaryCard: {
    backgroundColor: '#1a3c4d',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  summaryLabel: {
    fontSize: 13,
    color: '#8aaa94',
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#e8dfc8',
  },
  discountText: {
    color: '#7a9c87',
  },
  totalRow: {
    borderBottomWidth: 0,
    paddingBottom: 0,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#e8dfc8',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7a9c87',
  },
  paymentMethodCard: {
    backgroundColor: '#1a3c4d',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentMethodIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  paymentMethodDetails: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 2,
  },
  cardNumber: {
    fontSize: 12,
    color: '#8aaa94',
    marginBottom: 2,
    fontFamily: 'monospace',
  },
  cardHolder: {
    fontSize: 11,
    color: '#8aaa94',
  },
  paymentSubtext: {
    fontSize: 11,
    color: '#8aaa94',
  },
  editButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(122, 156, 135, 0.2)',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#7a9c87',
  },
  editButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#7a9c87',
  },
  termsContainer: {
    backgroundColor: 'rgba(122, 156, 135, 0.1)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  termsText: {
    fontSize: 11,
    color: '#8aaa94',
    lineHeight: 16,
  },
  termsLink: {
    color: '#7a9c87',
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: '#7a9c87',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  confirmButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a3c4d',
  },
  securityInfo: {
    textAlign: 'center',
    fontSize: 11,
    color: '#8aaa94',
    marginTop: 8,
  },
});
