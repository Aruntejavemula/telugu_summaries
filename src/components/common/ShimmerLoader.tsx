import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';

interface ShimmerLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function ShimmerLoader({
  width = '100%',
  height = 20,
  borderRadius = 8,
  style,
}: ShimmerLoaderProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [animatedValue]);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <Animated.View
      style={[
        styles.shimmer,
        {
          width: width as number,
          height,
          borderRadius,
          opacity,
        },
        style,
      ]}
    />
  );
}

export function SummaryRowShimmer() {
  return (
    <View style={styles.rowContainer}>
      <ShimmerLoader width={150} height={20} style={styles.titleShimmer} />
      <View style={styles.row}>
        {[1, 2, 3].map((i) => (
          <View key={i} style={styles.cardShimmer}>
            <ShimmerLoader width={120} height={160} borderRadius={12} />
            <ShimmerLoader width={100} height={14} style={styles.textShimmer} />
            <ShimmerLoader width={70} height={12} style={styles.textShimmer} />
          </View>
        ))}
      </View>
    </View>
  );
}

export function HomeShimmer() {
  return (
    <View style={styles.homeShimmer}>
      <ShimmerLoader height={140} borderRadius={16} style={styles.weeklyShimmer} />
      <SummaryRowShimmer />
      <SummaryRowShimmer />
    </View>
  );
}

const styles = StyleSheet.create({
  shimmer: {
    backgroundColor: Colors.silverFoil,
  },
  rowContainer: {
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 12,
  },
  cardShimmer: {
    gap: 6,
  },
  titleShimmer: {
    marginBottom: 8,
  },
  textShimmer: {
    marginTop: 4,
  },
  homeShimmer: {
    padding: 16,
  },
  weeklyShimmer: {
    marginBottom: 16,
  },
});
