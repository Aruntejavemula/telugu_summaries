import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors } from '../../constants/colors';
import { Summary } from '../../models/types';

type AudioFormatSelectionScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, object>>;
  route: RouteProp<
    { AudioFormatSelection: { summaryId: string; summary: Summary } },
    'AudioFormatSelection'
  >;
};

export function AudioFormatSelectionScreen({
  navigation,
  route,
}: AudioFormatSelectionScreenProps) {
  const { summaryId, summary } = route.params;

  const handleSelect = (format: 'podcast' | 'audiobook') => {
    (navigation as any).navigate('AudioPlayer', { summaryId, summary, format });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color={Colors.navy} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Image
          source={{ uri: summary.coverImageUrl }}
          style={styles.cover}
          contentFit="cover"
        />
        <Text style={styles.title}>{summary.title}</Text>
        <Text style={styles.subtitle}>Choose your listening format</Text>

        <View style={styles.options}>
          <TouchableOpacity
            style={styles.optionCard}
            onPress={() => handleSelect('podcast')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="mic" size={32} color={Colors.yaleBlue} />
            <Text style={styles.optionTitle}>Podcast</Text>
            <Text style={styles.optionDescription}>
              Conversational style with commentary
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionCard}
            onPress={() => handleSelect('audiobook')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="headphones" size={32} color={Colors.yaleBlue} />
            <Text style={styles.optionTitle}>Audiobook</Text>
            <Text style={styles.optionDescription}>
              Narrated summary reading
            </Text>
          </TouchableOpacity>
        </View>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  cover: {
    width: 140,
    height: 190,
    borderRadius: 12,
    backgroundColor: Colors.cultured,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.navy,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.auroMetalSaurus,
    marginBottom: 32,
  },
  options: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  optionCard: {
    flex: 1,
    backgroundColor: Colors.cultured,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.azureishWhite,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.navy,
  },
  optionDescription: {
    fontSize: 12,
    color: Colors.auroMetalSaurus,
    textAlign: 'center',
  },
});
