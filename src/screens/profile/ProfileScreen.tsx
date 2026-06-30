import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { ProfileImage } from '../../components/common/ProfileImage';
import { useAuth } from '../../hooks/useAuth';

type ProfileScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

interface ProfileMenuItem {
  icon: string;
  label: string;
  color: string;
  backgroundColor: string;
  onPress: () => void;
}

export function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { user, sessionState, signOut, deleteAccount } = useAuth();

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: signOut },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action is permanent. All your data including favorites will be deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: deleteAccount },
      ],
    );
  };

  const menuItems: ProfileMenuItem[] = [
    {
      icon: 'card-membership',
      label: 'Subscription',
      color: Colors.profileYellow,
      backgroundColor: Colors.profileYellowBackground,
      onPress: () => (navigation as any).navigate('Subscriptions'),
    },
    {
      icon: 'privacy-tip',
      label: 'Privacy Policy',
      color: Colors.profileGreen,
      backgroundColor: Colors.profileGreenBackground,
      onPress: () => Linking.openURL('https://tanga.app/privacy'),
    },
    {
      icon: 'description',
      label: 'Terms of Service',
      color: Colors.profilePurple,
      backgroundColor: Colors.profilePurpleBackground,
      onPress: () => Linking.openURL('https://tanga.app/terms'),
    },
    {
      icon: 'delete-outline',
      label: 'Delete Account',
      color: Colors.profileRed,
      backgroundColor: Colors.profileRedBackground,
      onPress: handleDeleteAccount,
    },
  ];

  const isAnonymous = sessionState === 'anonymous';
  const displayName = user?.displayName ?? 'Anonymous User';
  const email = user?.email ?? 'Not signed in';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <ProfileImage url={user?.photoURL ?? undefined} size={80} />
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{email}</Text>
        {isAnonymous && (
          <TouchableOpacity
            style={styles.signInPrompt}
            onPress={() => (navigation as any).navigate('Auth')}
          >
            <Text style={styles.signInPromptText}>
              Sign in to unlock all features
            </Text>
            <MaterialIcons name="arrow-forward" size={16} color={Colors.yaleBlue} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={item.onPress}
            activeOpacity={0.7}
          >
            <View
              style={[styles.menuIconContainer, { backgroundColor: item.backgroundColor }]}
            >
              <MaterialIcons
                name={item.icon as keyof typeof MaterialIcons.glyphMap}
                size={22}
                color={item.color}
              />
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <MaterialIcons name="chevron-right" size={22} color={Colors.silverFoil} />
          </TouchableOpacity>
        ))}
      </View>

      {!isAnonymous && (
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <MaterialIcons name="logout" size={20} color={Colors.red} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.version}>Tanga v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cultured,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 24,
    backgroundColor: Colors.white,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.navy,
    marginTop: 12,
  },
  email: {
    fontSize: 14,
    color: Colors.auroMetalSaurus,
    marginTop: 4,
  },
  signInPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.azureishWhite,
    borderRadius: 20,
  },
  signInPromptText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.yaleBlue,
  },
  menuSection: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    margin: 16,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cultured,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: Colors.navy,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginTop: 8,
    paddingVertical: 14,
    backgroundColor: Colors.white,
    borderRadius: 12,
  },
  signOutText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.red,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.silverFoil,
    marginTop: 24,
    marginBottom: 32,
  },
});
