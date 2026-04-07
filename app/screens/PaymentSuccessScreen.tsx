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

interface PaymentSuccessScreenProps {
  doctor: Doctor;
  transactionId?: string;
  onDone: () => void;
}

export default function PaymentSuccessScreen({
  doctor,
  transactionId,
  onDone,
}: PaymentSuccessScreenProps) {
  // Generate a reference ID if not provided
  const referenceId = transactionId || `MED-${Date.now().toString().slice(-8)}`;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Icon */}
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
          <Text style={styles.successTitle}>Payment Successful!</Text>
          <Text style={styles.successSubtitle}>
            Your appointment has been confirmed
          </Text>
        </View>

        {/* Appointment Confirmation Card */}
        <View style={styles.confirmationCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderText}>Appointment Confirmed</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>CONFIRMED</Text>
            </View>
          </View>

          {/* Doctor Info */}
          <View style={styles.doctorSection}>
            <View
              style={[
                styles.largeAvatar,
                { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
              ]}
            >
              <Text style={styles.largeAvatarEmoji}>{doctor.avatar}</Text>
            </View>
            <Text style={styles.doctorName}>{doctor.name}</Text>
            <Text style={styles.doctorSpec}>{doctor.specialty}</Text>
            <View style={styles.ratingContainer}>
              <Text style={styles.rating}>★★★★★ {doctor.rating}</Text>
            </View>
          </View>

          {/* Details Grid */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailCard}>
              <Text style={styles.detailIcon}>📅</Text>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>Apr 10, 2026</Text>
            </View>
            <View style={styles.detailCard}>
              <Text style={styles.detailIcon}>🕑</Text>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>10:30 AM</Text>
            </View>
            <View style={styles.detailCard}>
              <Text style={styles.detailIcon}>📹</Text>
              <Text style={styles.detailLabel}>Type</Text>
              <Text style={styles.detailValue}>Video Call</Text>
            </View>
            <View style={styles.detailCard}>
              <Text style={styles.detailIcon}>⏱️</Text>
              <Text style={styles.detailLabel}>Duration</Text>
              <Text style={styles.detailValue}>30 min</Text>
            </View>
          </View>
        </View>

        {/* Payment Info */}
        <View style={styles.paymentInfoCard}>
          <Text style={styles.paymentInfoTitle}>Payment Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Consultation</Text>
            <Text style={styles.infoValue}>120 TND</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Platform Fee</Text>
            <Text style={styles.infoValue}>5 TND</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Discount</Text>
            <Text style={[styles.infoValue, styles.discountValue]}>−12 TND</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalValue}>113 TND</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.referenceContainer}>
            <Text style={styles.referenceLabel}>Reference ID</Text>
            <Text style={styles.referenceValue}>{referenceId}</Text>
          </View>
        </View>

        {/* Next Steps */}
        <View style={styles.nextStepsCard}>
          <Text style={styles.nextStepsTitle}>What's Next?</Text>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Check Your Email</Text>
              <Text style={styles.stepDescription}>
                Confirmation details have been sent to your email
              </Text>
            </View>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Join the Call</Text>
              <Text style={styles.stepDescription}>
                Join 10 minutes before the scheduled time
              </Text>
            </View>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Get Your Prescription</Text>
              <Text style={styles.stepDescription}>
                Receive prescription digitally after consultation
              </Text>
            </View>
          </View>
        </View>

        {/* Support Info */}
        <View style={styles.supportCard}>
          <Text style={styles.supportIcon}>💬</Text>
          <Text style={styles.supportTitle}>Need Help?</Text>
          <Text style={styles.supportText}>
            Contact our support team 24/7 at support@medconsult.com
          </Text>
        </View>

        {/* Done Button */}
        <TouchableOpacity style={styles.doneButton} onPress={onDone}>
          <Text style={styles.doneButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingBottom: 40,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 28,
    marginTop: 12,
  },
  successIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#7a9c87',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  checkmark: {
    fontSize: 40,
    color: '#000000',
    fontWeight: '700',
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e8dfc8',
    marginBottom: 4,
  },
  successSubtitle: {
    fontSize: 12,
    color: '#8aaa94',
  },
  confirmationCard: {
    backgroundColor: '#1a3c4d',
    borderRadius: 18,
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    paddingBottom: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardHeaderText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8dfc8',
  },
  badge: {
    backgroundColor: '#7a9c87',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1a3c4d',
  },
  doctorSection: {
    alignItems: 'center',
    marginBottom: 18,
    paddingBottom: 18,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  largeAvatar: {
    width: 70,
    height: 70,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  largeAvatarEmoji: {
    fontSize: 36,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e8dfc8',
    marginBottom: 2,
  },
  doctorSpec: {
    fontSize: 12,
    color: '#8aaa94',
    marginBottom: 8,
  },
  ratingContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  rating: {
    fontSize: 11,
    fontWeight: '600',
    color: '#b8934a',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  detailCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  detailIcon: {
    fontSize: 20,
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 10,
    color: '#8aaa94',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e8dfc8',
  },
  paymentInfoCard: {
    backgroundColor: '#1a3c4d',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  paymentInfoTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 12,
    color: '#8aaa94',
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e8dfc8',
  },
  discountValue: {
    color: '#7a9c87',
  },
  infoDivider: {
    height: 0.5,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 8,
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e8dfc8',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#7a9c87',
  },
  referenceContainer: {
    marginTop: 8,
  },
  referenceLabel: {
    fontSize: 10,
    color: '#8aaa94',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  referenceValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e8dfc8',
    fontFamily: 'monospace',
  },
  nextStepsCard: {
    backgroundColor: '#1a3c4d',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  nextStepsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 14,
    textTransform: 'uppercase',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#7a9c87',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a3c4d',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 2,
  },
  stepDescription: {
    fontSize: 11,
    color: '#8aaa94',
    lineHeight: 15,
  },
  supportCard: {
    backgroundColor: 'rgba(122, 156, 135, 0.15)',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#7a9c87',
  },
  supportIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  supportTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 2,
  },
  supportText: {
    fontSize: 11,
    color: '#8aaa94',
    textAlign: 'center',
  },
  doneButton: {
    backgroundColor: '#7a9c87',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  doneButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a3c4d',
  },
});
