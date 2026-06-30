import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import { Audio } from 'expo-av';
import { Colors } from '../../constants/colors';
import { Summary } from '../../models/types';
import { USE_MOCK_DATA } from '../../config';

type AudioPlayerScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, object>>;
  route: RouteProp<
    {
      AudioPlayer: {
        summaryId: string;
        summary: Summary;
        format: 'podcast' | 'audiobook';
      };
    },
    'AudioPlayer'
  >;
};

function formatTime(millis: number): string {
  const totalSeconds = Math.floor(millis / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function AudioPlayerScreen({ navigation, route }: AudioPlayerScreenProps) {
  const { summary, format, summaryId } = route.params;
  const soundRef = useRef<Audio.Sound | null>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadAudio() {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          staysActiveInBackground: true,
          playsInSilentModeIOS: true,
        });

        const folder = format === 'podcast' ? 'podcasts' : 'audiobooks';
        let url: string;
        if (USE_MOCK_DATA) {
          url = `https://example.com/${folder}/${summaryId}.mp3`;
        } else {
          const storage = (await import('@react-native-firebase/storage')).default;
          url = await storage()
            .ref(`${folder}/${summaryId}.mp3`)
            .getDownloadURL();
        }

        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: url },
          { shouldPlay: false },
        );

        if (!mounted) {
          await newSound.unloadAsync();
          return;
        }

        newSound.setOnPlaybackStatusUpdate((status) => {
          if (!status.isLoaded) return;
          setPosition(status.positionMillis);
          setDuration(status.durationMillis ?? 0);
          setIsPlaying(status.isPlaying);
        });

        soundRef.current = newSound;
        setSound(newSound);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    }

    loadAudio();
    return () => {
      mounted = false;
      soundRef.current?.unloadAsync();
    };
  }, [summaryId, format]);

  const togglePlayPause = useCallback(async () => {
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
    } else {
      await sound.playAsync();
    }
  }, [sound, isPlaying]);

  const seekTo = useCallback(
    async (value: number) => {
      if (!sound) return;
      await sound.setPositionAsync(value);
    },
    [sound],
  );

  const skipForward = useCallback(async () => {
    if (!sound) return;
    await sound.setPositionAsync(Math.min(position + 15000, duration));
  }, [sound, position, duration]);

  const skipBackward = useCallback(async () => {
    if (!sound) return;
    await sound.setPositionAsync(Math.max(position - 15000, 0));
  }, [sound, position]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="keyboard-arrow-down" size={28} color={Colors.navy} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Image
          source={{ uri: summary.coverImageUrl }}
          style={styles.cover}
          contentFit="cover"
        />

        <View style={styles.formatBadge}>
          <MaterialIcons
            name={format === 'podcast' ? 'mic' : 'headphones'}
            size={14}
            color={Colors.yaleBlue}
          />
          <Text style={styles.formatText}>
            {format === 'podcast' ? 'Podcast' : 'Audiobook'}
          </Text>
        </View>

        <Text style={styles.title}>{summary.title}</Text>
        <Text style={styles.author}>{summary.author}</Text>

        <View style={styles.sliderContainer}>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={duration || 1}
            value={position}
            onSlidingComplete={seekTo}
            minimumTrackTintColor={Colors.yaleBlue}
            maximumTrackTintColor={Colors.silverFoil}
            thumbTintColor={Colors.yaleBlue}
          />
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>{formatTime(position)}</Text>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity onPress={skipBackward} style={styles.skipButton}>
            <MaterialIcons name="replay-10" size={32} color={Colors.navy} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={togglePlayPause}
            style={styles.playButton}
            disabled={loading}
          >
            <MaterialIcons
              name={isPlaying ? 'pause' : 'play-arrow'}
              size={40}
              color={Colors.white}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={skipForward} style={styles.skipButton}>
            <MaterialIcons name="forward-10" size={32} color={Colors.navy} />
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
    alignItems: 'flex-start',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  cover: {
    width: 200,
    height: 270,
    borderRadius: 16,
    backgroundColor: Colors.cultured,
    marginBottom: 20,
  },
  formatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(15, 76, 144, 0.1)',
    borderRadius: 16,
    marginBottom: 12,
  },
  formatText: {
    fontSize: 12,
    color: Colors.yaleBlue,
    fontWeight: '500',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.navy,
    textAlign: 'center',
    marginBottom: 4,
  },
  author: {
    fontSize: 14,
    color: Colors.auroMetalSaurus,
    marginBottom: 32,
  },
  sliderContainer: {
    width: '100%',
    marginBottom: 24,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  timeText: {
    fontSize: 12,
    color: Colors.auroMetalSaurus,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
  },
  skipButton: {
    padding: 8,
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.yaleBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
