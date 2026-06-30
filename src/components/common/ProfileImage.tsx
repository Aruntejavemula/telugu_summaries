import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '../../constants/colors';

interface ProfileImageProps {
  url?: string;
  size?: number;
}

export function ProfileImage({ url, size = 40 }: ProfileImageProps) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      <Image
        source={url ? { uri: url } : require('../../../assets/default-avatar.png')}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
        contentFit="cover"
        placeholder={require('../../../assets/default-avatar.png')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: Colors.cultured,
  },
  image: {
    backgroundColor: Colors.cultured,
  },
});
