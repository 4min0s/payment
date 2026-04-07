import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Image,
} from 'react-native';

interface HomeScreenProps {
  username: string;
  onNavigateToBooking: () => void;
  onNavigateToProfile?: () => void;
}

export default function HomeScreen({ username, onNavigateToBooking, onNavigateToProfile }: HomeScreenProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>{getGreeting()}, {username}! 👋</Text>
          <Text style={styles.subtitle}>
            Welcome to MedConsult - Your Health, Connected
          </Text>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📅</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
            <Text style={styles.statValue}>0</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>✅</Text>
            <Text style={styles.statLabel}>Completed</Text>
            <Text style={styles.statValue}>0</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⏱️</Text>
            <Text style={styles.statLabel}>Hours Saved</Text>
            <Text style={styles.statValue}>0</Text>
          </View>
        </View>

        {/* Featured Services */}
        <Text style={styles.sectionTitle}>Featured Services</Text>
        
        <TouchableOpacity style={styles.serviceCard} onPress={onNavigateToBooking}>
          <View style={styles.serviceIconContainer}>
            <Text style={styles.serviceIcon}>👨‍⚕️</Text>
          </View>
          <View style={styles.serviceContent}>
            <Text style={styles.serviceTitle}>Book a Doctor</Text>
            <Text style={styles.serviceDescription}>
              Find and book a consultation with experienced doctors
            </Text>
          </View>
          <Text style={styles.serviceArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.serviceCard}>
          <View style={styles.serviceIconContainer}>
            <Text style={styles.serviceIcon}>💊</Text>
          </View>
          <View style={styles.serviceContent}>
            <Text style={styles.serviceTitle}>Browse Medicines</Text>
            <Text style={styles.serviceDescription}>
              Find and order medicines online (Coming Soon)
            </Text>
          </View>
          <Text style={styles.serviceArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.serviceCard}>
          <View style={styles.serviceIconContainer}>
            <Text style={styles.serviceIcon}>🩺</Text>
          </View>
          <View style={styles.serviceContent}>
            <Text style={styles.serviceTitle}>Health Tips</Text>
            <Text style={styles.serviceDescription}>
              Get expert health advice and wellness tips (Coming Soon)
            </Text>
          </View>
          <Text style={styles.serviceArrow}>→</Text>
        </TouchableOpacity>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerIcon}>ℹ️</Text>
          <View style={styles.infoBannerContent}>
            <Text style={styles.infoBannerTitle}>Quick Tip</Text>
            <Text style={styles.infoBannerText}>
              Consultations with doctors are available 24/7. Book anytime that suits you!
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <NavItem icon="⌂" label="Home" active={true} />
        <NavItem icon="📅" label="Bookings" onPress={onNavigateToBooking} />
        <NavItem icon="💬" label="Messages" />
        <NavItem icon="◯" label="Profile" onPress={onNavigateToProfile} />
      </View>
    </SafeAreaView>
  );
}

interface NavItemProps {
  icon: string;
  label: string;
  active?: boolean;
  onPress?: () => void;
}

function NavItem({ icon, label, active = false, onPress }: NavItemProps) {
  return (
    <TouchableOpacity style={styles.navItem} onPress={onPress}>
      <Text style={styles.navIcon}>{icon}</Text>
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>
        {label}
      </Text>
    </TouchableOpacity>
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
    paddingBottom: 80,
  },
  header: {
    marginBottom: 28,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#e8dfc8',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#8aaa94',
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1a3c4d',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#8aaa94',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e8dfc8',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 14,
    marginTop: 8,
  },
  serviceCard: {
    backgroundColor: '#1a3c4d',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  serviceIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceIcon: {
    fontSize: 24,
  },
  serviceContent: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 12,
    color: '#8aaa94',
    lineHeight: 16,
  },
  serviceArrow: {
    fontSize: 20,
    color: '#7a9c87',
  },
  infoBanner: {
    backgroundColor: 'rgba(122, 156, 135, 0.2)',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#7a9c87',
  },
  infoBannerIcon: {
    fontSize: 20,
    marginTop: 2,
  },
  infoBannerContent: {
    flex: 1,
  },
  infoBannerTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 4,
  },
  infoBannerText: {
    fontSize: 12,
    color: '#8aaa94',
    lineHeight: 16,
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: '#1a3c4d',
    borderTopWidth: 0.5,
    borderTopColor: '#1a3c4d',
    paddingVertical: 10,
    paddingBottom: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingVertical: 4,
  },
  navIcon: {
    fontSize: 18,
  },
  navLabel: {
    fontSize: 10,
    color: '#8aaa94',
  },
  navLabelActive: {
    color: '#e8dfc8',
  },
});
