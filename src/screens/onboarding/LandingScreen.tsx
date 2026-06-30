import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Gradients } from '../../constants/colors';
import { TangaButton } from '../../components/common/TangaButton';

type LandingScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

export function LandingScreen({ navigation }: LandingScreenProps) {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../../assets/landing_image.png')}
        style={styles.background}
        resizeMode="cover"
      >
        <LinearGradient
          colors={Gradients.landing}
          style={styles.gradient}
        >
          <View style={styles.content}>
            <Text style={styles.tagline}>
              The simplest, most focused way to experience life-changing book summaries.
            </Text>
            <TangaButton
              text="Get Started"
              onPress={() => navigation.navigate('Onboarding')}
              variant="secondary"
              size="small"
            />
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    padding: 50,
    alignItems: 'center',
    gap: 20,
  },
  tagline: {
    fontSize: 24,
    fontWeight: '400',
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 34,
  },
});
