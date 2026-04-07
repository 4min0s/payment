import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';

interface ProfileScreenProps {
  username: string;
  onLogout: () => void;
  onNavigateHome?: () => void;
  onNavigateBooking?: () => void;
}

// Avatar colors for each user
const getAvatarColor = (username: string) => {
  const colors: { [key: string]: string } = {
    selim: '#e4f0e8',
    hana: '#fdf3e0',
    intissar: '#e8edf8',
  };
  return colors[username.toLowerCase()] || '#ede8df';
};

// Avatar emoji for each user
const getAvatarEmoji = (username: string) => {
  const emojis: { [key: string]: string } = {
    selim: '👨‍💼',
    hana: '👩‍💼',
    intissar: '👩‍💼',
  };
  return emojis[username.toLowerCase()] || '👤';
};

export default function ProfileScreen({ username, onLogout, onNavigateHome, onNavigateBooking }: ProfileScreenProps) {
  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: onLogout,
        style: 'destructive',
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>My Profile</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          {/* Avatar */}
          <View
            style={[
              styles.avatarContainer,
              { backgroundColor: getAvatarColor(username) },
            ]}
          >
            <Text style={styles.avatarEmoji}>{getAvatarEmoji(username)}</Text>
          </View>

          {/* User Info */}
          <Text style={styles.username}>{username.charAt(0).toUpperCase() + username.slice(1)}</Text>
          <Text style={styles.userStatus}>Active Member</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statName}>Appointments</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>4.8</Text>
              <Text style={styles.statName}>Rating</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statName}>Doctors</Text>
            </View>
          </View>
        </View>

        {/* Settings Sections */}
        <Text style={styles.sectionLabel}>Account Settings</Text>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Text style={styles.settingIcon}>👤</Text>
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Edit Profile</Text>
            <Text style={styles.settingSubtitle}>Update your personal information</Text>
          </View>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Text style={styles.settingIcon}>🔒</Text>
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Change Password</Text>
            <Text style={styles.settingSubtitle}>Update your password</Text>
          </View>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Text style={styles.settingIcon}>🔔</Text>
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Notifications</Text>
            <Text style={styles.settingSubtitle}>Manage notification preferences</Text>
          </View>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        <Text style={styles.sectionLabel}>More</Text>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Text style={styles.settingIcon}>📋</Text>
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Terms & Conditions</Text>
            <Text style={styles.settingSubtitle}>View our terms and conditions</Text>
          </View>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Text style={styles.settingIcon}>🛡️</Text>
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Privacy Policy</Text>
            <Text style={styles.settingSubtitle}>View our privacy policy</Text>
          </View>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutButtonText}>🚪 Logout</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text style={styles.versionText}>MedConsult v1.0.0</Text>
      </ScrollView>

      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <NavItem icon="⌂" label="Home" onPress={onNavigateHome} />
        <NavItem icon="📅" label="Bookings" onPress={onNavigateBooking} />
        <NavItem icon="💬" label="Messages" />
        <NavItem icon="◯" label="Profile" active={true} />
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
  headerSection: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#e8dfc8',
  },
  profileCard: {
    backgroundColor: '#1a3c4d',
    borderRadius: 24,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarEmoji: {
    fontSize: 48,
  },
  username: {
    fontSize: 22,
    fontWeight: '700',
    color: '#e8dfc8',
    marginBottom: 4,
  },
  userStatus: {
    fontSize: 12,
    color: '#8aaa94',
    marginBottom: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingTop: 20,
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#7a9c87',
    marginBottom: 4,
  },
  statName: {
    fontSize: 11,
    color: '#8aaa94',
    textTransform: 'capitalize',
  },
  divider: {
    width: 0.5,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8aaa94',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
    marginTop: 8,
  },
  settingItem: {
    backgroundColor: '#1a3c4d',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingIcon: {
    fontSize: 20,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8dfc8',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 11,
    color: '#8aaa94',
  },
  settingArrow: {
    fontSize: 18,
    color: '#7a9c87',
  },
  logoutButton: {
    backgroundColor: 'rgba(220, 53, 69, 0.2)',
    borderWidth: 1,
    borderColor: '#dc3545',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 12,
  },
  logoutButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ff6b6b',
  },
  versionText: {
    textAlign: 'center',
    fontSize: 11,
    color: '#8aaa94',
    marginTop: 16,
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
