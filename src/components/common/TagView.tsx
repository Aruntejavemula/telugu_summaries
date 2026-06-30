import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

interface TagViewProps {
  title: string;
  icon?: string;
  small?: boolean;
}

export function TagView({ title, icon, small }: TagViewProps) {
  return (
    <View style={[styles.container, small && styles.containerSmall]}>
      {icon && (
        <MaterialIcons
          name={icon as keyof typeof MaterialIcons.glyphMap}
          size={small ? 12 : 14}
          color={Colors.white}
          style={styles.icon}
        />
      )}
      <Text style={[styles.text, small && styles.textSmall]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  containerSmall: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  icon: {
    marginRight: 4,
  },
  text: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  textSmall: {
    fontSize: 10,
  },
});
