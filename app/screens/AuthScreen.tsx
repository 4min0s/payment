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
} from 'react-native';

// Hardcoded user credentials
const VALID_USERS = {
  selim: '1234',
  hana: '1234',
  intissar: '1234',
};

interface AuthScreenProps {
  onSuccess: (username: string) => void;
}

export default function AuthScreen({ onSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!isLogin && !fullName) {
      Alert.alert('Error', 'Please enter your full name');
      return;
    }

    // Validate login credentials
    if (isLogin) {
      const username = email.toLowerCase();
      
      if (!(username in VALID_USERS)) {
        Alert.alert('Error', 'Username not found. Valid users: selim, hana, intissar');
        return;
      }

      if (VALID_USERS[username as keyof typeof VALID_USERS] !== password) {
        Alert.alert('Error', 'Incorrect password. Please try again.');
        return;
      }
    }

    setLoading(true);
    try {
      // Simulate auth delay
      setTimeout(() => {
        setLoading(false);
        onSuccess(email); // Pass username to success callback
      }, 800);
    } catch (error) {
      Alert.alert('Error', 'Authentication failed');
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.authBg}>
          {/* Header */}
          <View style={styles.headerContainer}>
            <Text style={styles.logo}>Medra</Text>
            <Text style={styles.tagline}>Your health, connected</Text>
          </View>

          {/* Tabs */}
          <View style={styles.tabsContainer}>
            <TouchableOpacity
              style={[styles.tab, isLogin && styles.activeTab]}
              onPress={() => setIsLogin(true)}
            >
              <Text style={[styles.tabText, isLogin && styles.activeTabText]}>
                Log in
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, !isLogin && styles.activeTab]}
              onPress={() => setIsLogin(false)}
            >
              <Text style={[styles.tabText, !isLogin && styles.activeTabText]}>
                Sign up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {!isLogin && (
              <>
                <Text style={styles.label}>Full name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Jane Doe"
                  placeholderTextColor="rgba(232, 223, 200, 0.3)"
                  value={fullName}
                  onChangeText={setFullName}
                />
              </>
            )}

            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder={isLogin ? 'selim, hana, or intissar' : 'Choose username'}
              placeholderTextColor="rgba(232, 223, 200, 0.3)"
              keyboardType="ascii-capable"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder={isLogin ? '••••••••' : 'Create a password'}
              placeholderTextColor="rgba(232, 223, 200, 0.3)"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {isLogin && (
              <TouchableOpacity style={styles.forgotContainer}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleAuth}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Processing...' : isLogin ? 'Continue' : 'Create account'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Buttons */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialButton}>
              <Text style={styles.socialText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Text style={styles.socialText}>Apple</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Text style={styles.socialText}>Facebook</Text>
            </TouchableOpacity>
          </View>

          {/* Terms */}
          <Text style={styles.termsText}>
            By continuing you agree to our Terms & Privacy Policy
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContent: {
    flexGrow: 1,
  },
  authBg: {
    flex: 1,
    backgroundColor: 'linear-gradient(160deg, #1a3c4d 0%, #0f2438 55%, #162e1e 100%)',
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 32,
  },
  headerContainer: {
    marginBottom: 36,
  },
  logo: {
    fontSize: 28,
    fontWeight: '600',
    color: '#e8dfc8',
    letterSpacing: 0.5,
    marginBottom: 4,
    fontFamily: 'serif',
  },
  tagline: {
    fontSize: 12,
    color: '#8aaa94',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 4,
    marginBottom: 28,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 9,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(232, 223, 200, 0.5)',
  },
  activeTabText: {
    color: '#e8dfc8',
  },
  formContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 11,
    color: '#7a9985',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#e8dfc8',
    marginBottom: 16,
    fontFamily: 'System',
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginBottom: 16,
    marginTop: -8,
  },
  forgotText: {
    fontSize: 12,
    color: '#8aaa94',
  },
  button: {
    backgroundColor: '#7a9c87',
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1a3c4d',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  dividerText: {
    marginHorizontal: 12,
    color: 'rgba(232, 223, 200, 0.25)',
    fontSize: 12,
  },
  socialContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  socialButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  socialText: {
    fontSize: 12,
    color: 'rgba(232, 223, 200, 0.6)',
    fontWeight: '500',
  },
  termsText: {
    textAlign: 'center',
    fontSize: 11,
    color: 'rgba(232, 223, 200, 0.3)',
    marginTop: 'auto',
  },
});
