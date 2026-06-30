import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Gradients } from '../../constants/colors';
import { USE_MOCK_DATA } from '../../config';

interface PackageInfo {
  identifier: string;
  product: { title: string; priceString: string };
}

type SubscriptionsScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

export function SubscriptionsScreen({ navigation }: SubscriptionsScreenProps) {
  const [packages, setPackages] = useState<PackageInfo[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOfferings() {
      if (USE_MOCK_DATA) {
        setPackages([
          { identifier: 'monthly', product: { title: 'Monthly', priceString: '$4.99/mo' } },
          { identifier: 'yearly', product: { title: 'Yearly', priceString: '$29.99/yr' } },
        ]);
        setLoading(false);
        return;
      }
      try {
        const Purchases = (await import('react-native-purchases')).default;
        const offerings = await Purchases.getOfferings();
        const available = offerings.current?.availablePackages ?? [];
        setPackages(available);
      } catch {
        // RevenueCat not configured
      } finally {
        setLoading(false);
      }
    }
    loadOfferings();
  }, []);

  const handlePurchase = async () => {
    if (USE_MOCK_DATA) {
      Alert.alert('Demo Mode', 'Subscription purchases are disabled in demo mode.');
      return;
    }
    if (packages.length === 0) return;
    try {
      const Purchases = (await import('react-native-purchases')).default;
      const selected = packages[selectedIndex];
      await Purchases.purchasePackage(selected);
      Alert.alert('Success', 'Subscription activated!');
      navigation.goBack();
    } catch (err) {
      if ((err as Record<string, boolean>)?.userCancelled) return;
      Alert.alert('Error', 'Purchase failed. Please try again.');
    }
  };

  const features = [
    { icon: 'headphones', text: 'Unlimited audio summaries' },
    { icon: 'menu-book', text: 'Full text summaries' },
    { icon: 'auto-awesome', text: 'AI-powered insights' },
    { icon: 'bookmark', text: 'Unlimited library saves' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color={Colors.navy} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Unlock Tanga Premium</Text>
        <Text style={styles.subtitle}>
          Get unlimited access to all book summaries, audio, and AI features
        </Text>

        <View style={styles.featuresList}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <MaterialIcons
                name={feature.icon as keyof typeof MaterialIcons.glyphMap}
                size={22}
                color={Colors.yaleBlue}
              />
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>

        {packages.length > 0 ? (
          <View style={styles.plans}>
            {packages.map((pkg, index) => (
              <TouchableOpacity
                key={pkg.identifier}
                style={[
                  styles.planCard,
                  selectedIndex === index && styles.planCardSelected,
                ]}
                onPress={() => setSelectedIndex(index)}
              >
                <Text
                  style={[
                    styles.planTitle,
                    selectedIndex === index && styles.planTitleSelected,
                  ]}
                >
                  {pkg.product.title}
                </Text>
                <Text
                  style={[
                    styles.planPrice,
                    selectedIndex === index && styles.planPriceSelected,
                  ]}
                >
                  {pkg.product.priceString}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.plans}>
            <TouchableOpacity
              style={[styles.planCard, selectedIndex === 0 && styles.planCardSelected]}
              onPress={() => setSelectedIndex(0)}
            >
              <Text style={[styles.planTitle, styles.planTitleSelected]}>Monthly</Text>
              <Text style={[styles.planPrice, styles.planPriceSelected]}>$4.99/mo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.planCard, selectedIndex === 1 && styles.planCardSelected]}
              onPress={() => setSelectedIndex(1)}
            >
              <Text style={styles.planTitle}>Yearly</Text>
              <Text style={styles.planPrice}>$29.99/yr</Text>
              <Text style={styles.planSavings}>Save 50%</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity onPress={handlePurchase} activeOpacity={0.8}>
          <LinearGradient
            colors={Gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.subscribeButton}
          >
            <Text style={styles.subscribeText}>Subscribe Now</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={async () => {
            if (USE_MOCK_DATA) {
              Alert.alert('Demo Mode', 'Restore is disabled in demo mode.');
              return;
            }
            try {
              const Purchases = (await import('react-native-purchases')).default;
              await Purchases.restorePurchases();
              Alert.alert('Restored', 'Purchases restored successfully');
            } catch {
              Alert.alert('Error', 'Restore failed');
            }
          }}
        >
          <Text style={styles.restoreText}>Restore Purchases</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 16,
    alignItems: 'flex-end',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.navy,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.auroMetalSaurus,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  featuresList: {
    alignSelf: 'stretch',
    gap: 12,
    marginBottom: 32,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureText: {
    fontSize: 15,
    color: Colors.tangaGray,
  },
  plans: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 24,
  },
  planCard: {
    flex: 1,
    borderWidth: 2,
    borderColor: Colors.azureishWhite,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 4,
  },
  planCardSelected: {
    borderColor: Colors.yaleBlue,
    backgroundColor: 'rgba(15, 76, 144, 0.05)',
  },
  planTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.auroMetalSaurus,
  },
  planTitleSelected: {
    color: Colors.yaleBlue,
  },
  planPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.tangaGray,
  },
  planPriceSelected: {
    color: Colors.navy,
  },
  planSavings: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.profileGreen,
    backgroundColor: Colors.profileGreenBackground,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 4,
  },
  subscribeButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 40,
  },
  subscribeText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  restoreText: {
    fontSize: 13,
    color: Colors.auroMetalSaurus,
  },
});
