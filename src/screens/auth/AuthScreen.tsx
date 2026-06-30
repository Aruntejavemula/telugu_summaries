import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { LoadingView } from '../../components/common/LoadingView';
import { useAuth } from '../../hooks/useAuth';

type AuthScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

export function AuthScreen({ navigation }: AuthScreenProps) {
  const { signInWithGoogle, signInWithApple, signInAnonymously, loading, error } =
    useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      Alert.alert('Error', err instanceof Error ? err.message : 'Sign in failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    setIsLoading(true);
    try {
      await signInWithApple();
    } catch (err) {
      Alert.alert('Error', err instanceof Error ? err.message : 'Sign in failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = async () => {
    setIsLoading(true);
    try {
      await signInAnonymously();
    } catch (err) {
      Alert.alert('Error', err instanceof Error ? err.message : 'Skip failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {isLoading && <LoadingView overlay />}

      <View style={styles.skipRow}>
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Image
            source={require('../../../assets/book_lover.png')}
            style={styles.image}
            contentFit="contain"
          />
        </View>

        <Text style={styles.welcomeTitle}>Welcome to Tanga</Text>
        <Text style={styles.welcomeSubtitle}>
          Sign in or Sign up with Google or Apple to start enjoying Tanga Now
        </Text>

        {Platform.OS === 'ios' && (
          <TouchableOpacity
            style={styles.appleButton}
            onPress={handleAppleSignIn}
            activeOpacity={0.8}
          >
            <Text style={styles.appleIcon}></Text>
            <Text style={styles.appleText}>Sign In with Apple</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.googleButton}
          onPress={handleGoogleSignIn}
          activeOpacity={0.8}
        >
          <Image
            source={require('../../../assets/google-icon.png')}
            style={styles.googleIcon}
            contentFit="contain"
          />
          <Text style={styles.googleText}>Sign In with Google</Text>
        </TouchableOpacity>

        <Text style={styles.termsText}>
          By signing in, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  skipRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  skipButton: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    backgroundColor: Colors.orangeTransparent,
    borderRadius: 100,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.orange,
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    marginBottom: 24,
  },
  image: {
    width: 250,
    height: 200,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '600',
    color: Colors.navy,
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: Colors.auroMetalSaurus,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 32,
    lineHeight: 22,
  },
  appleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.black,
    width: '100%',
    height: 56,
    borderRadius: 12,
    marginBottom: 12,
  },
  appleIcon: {
    color: Colors.white,
    fontSize: 20,
    marginRight: 8,
  },
  appleText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.navy,
    width: '100%',
    height: 56,
    borderRadius: 12,
    marginBottom: 16,
  },
  googleIcon: {
    width: 28,
    height: 28,
    marginRight: 8,
  },
  googleText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
  termsText: {
    fontSize: 12,
    color: Colors.auroMetalSaurus,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 18,
  },
});
