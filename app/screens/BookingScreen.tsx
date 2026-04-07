import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  FlatList,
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

interface BookingScreenProps {
  onSelectDoctor: (doctor: Doctor) => void;
  onLogout: () => void;
  onNavigateHome?: () => void;
  onNavigateProfile?: () => void;
}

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
  {
    id: '2',
    name: 'Dr. Sarra Ben Ali',
    specialty: 'Dermatologist',
    experience: 9,
    rating: 4.7,
    availability: 'tomorrow',
    avatar: '👩‍⚕️',
  },
  {
    id: '3',
    name: 'Dr. Youssef Trabelsi',
    specialty: 'Neurologist',
    experience: 18,
    rating: 4.8,
    availability: 'available',
    avatar: '👨‍⚕️',
  },
  {
    id: '4',
    name: 'Dr. Leila Hamdi',
    specialty: 'Pediatrician',
    experience: 11,
    rating: 4.9,
    availability: 'available',
    avatar: '👩‍⚕️',
  },
];

const specialties = ['All', 'Cardiology', 'Dermatology', 'Neurology', 'Pediatrics', 'Oncology'];

export default function BookingScreen({
  onSelectDoctor,
  onLogout,
  onNavigateHome,
  onNavigateProfile,
}: BookingScreenProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const DoctorCard = ({ doctor }: { doctor: Doctor }) => (
    <TouchableOpacity
      style={styles.doctorCard}
      onPress={() => onSelectDoctor(doctor)}
    >
      <View
        style={[
          styles.avatar,
          doctor.availability === 'available'
            ? styles.avatarGreen
            : styles.avatarAmber,
        ]}
      >
        <Text style={styles.avatarEmoji}>{doctor.avatar}</Text>
      </View>

      <View style={styles.doctorInfo}>
        <Text style={styles.doctorName}>{doctor.name}</Text>
        <Text style={styles.doctorSpec}>
          {doctor.specialty} · {doctor.experience} yrs exp.
        </Text>

        <View style={styles.doctorMeta}>
          <View
            style={[
              styles.badge,
              doctor.availability === 'available'
                ? styles.badgeGreen
                : styles.badgeAmber,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                doctor.availability === 'available'
                  ? styles.badgeTextGreen
                  : styles.badgeTextAmber,
              ]}
            >
              {doctor.availability === 'available'
                ? '✓ Available today'
                : '📅 Tomorrow'}
            </Text>
          </View>

          <Text style={styles.rating}>★ {doctor.rating}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.bookButton}
        onPress={() => onSelectDoctor(doctor)}
      >
        <Text style={styles.bookButtonText}>Book</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Find a Doctor</Text>
          <Text style={styles.headerSubtitle}>Book a consultation in minutes</Text>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or specialty..."
            placeholderTextColor="rgba(232, 223, 200, 0.4)"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Body */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Specialty Filter */}
        <Text style={styles.sectionLabel}>Specialty</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.pillsContainer}
          contentContainerStyle={styles.pillsContent}
        >
          {specialties.map((specialty) => (
            <TouchableOpacity
              key={specialty}
              style={[
                styles.pill,
                selectedSpecialty === specialty
                  ? styles.pillActive
                  : styles.pillInactive,
              ]}
              onPress={() => setSelectedSpecialty(specialty)}
            >
              <Text
                style={[
                  styles.pillText,
                  selectedSpecialty === specialty
                    ? styles.pillTextActive
                    : styles.pillTextInactive,
                ]}
              >
                {specialty}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Doctors List */}
        <Text style={styles.sectionLabel}>Available Doctors</Text>
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No doctors found</Text>
          </View>
        )}
      </ScrollView>

      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <NavItem 
          icon="⌂" 
          label="Home" 
          active={false} 
          onPress={onNavigateHome}
        />
        <NavItem 
          icon="📅" 
          label="Bookings" 
          active={true} 
        />
        <NavItem 
          icon="💬" 
          label="Messages" 
        />
        <NavItem 
          icon="◯" 
          label="Profile" 
          onPress={onNavigateProfile}
        />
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
  header: {
    backgroundColor: '#1a3c4d',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerContent: {
    marginBottom: 16,
  },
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchIcon: {
    fontSize: 14,
    color: 'rgba(232, 223, 200, 0.4)',
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#e8dfc8',
    fontSize: 13,
    fontFamily: 'System',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 80,
  },
  sectionLabel: {
    fontSize: 11,
    color: '#9b8e7e',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
    marginTop: 4,
    fontWeight: '600',
  },
  pillsContainer: {
    marginBottom: 20,
  },
  pillsContent: {
    gap: 8,
    paddingRight: 20,
  },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 0.5,
  },
  pillActive: {
    backgroundColor: '#1a3c4d',
  },
  pillInactive: {
    backgroundColor: '#ede8df',
    borderColor: '#d4c9b8',
  },
  pillText: {
    fontSize: 12,
    fontWeight: '500',
  },
  pillTextActive: {
    color: '#e8dfc8',
  },
  pillTextInactive: {
    color: '#6b5e50',
  },
  doctorCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 0.5,
    borderColor: '#e8e2d8',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarGreen: {
    backgroundColor: '#e4f0e8',
  },
  avatarAmber: {
    backgroundColor: '#fdf3e0',
  },
  avatarEmoji: {
    fontSize: 22,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a2e1a',
    marginBottom: 2,
  },
  doctorSpec: {
    fontSize: 12,
    color: '#7a6e60',
    marginBottom: 6,
  },
  doctorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  badge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 999,
  },
  badgeGreen: {
    backgroundColor: '#e4f0e8',
  },
  badgeAmber: {
    backgroundColor: '#fdf3e0',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '500',
  },
  badgeTextGreen: {
    color: '#2d6e3e',
  },
  badgeTextAmber: {
    color: '#8a5f1e',
  },
  rating: {
    fontSize: 11,
    color: '#b8934a',
    fontWeight: '500',
  },
  bookButton: {
    borderWidth: 0.5,
    borderColor: '#1a3c4d',
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  bookButtonText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#1a3c4d',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#7a6e60',
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 0.5,
    borderTopColor: '#e8e2d8',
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
    color: '#b8a898',
  },
  navLabelActive: {
    color: '#1a3c4d',
  },
});
