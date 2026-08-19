import React from 'react';
import { Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PrimaryButtonProps {
  title: string;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  onPress?: () => void;
  style?: object;
}

export function PrimaryButton({ title, icon, onPress, style }: PrimaryButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.button, style]}>
      {icon && <Ionicons name={icon} size={18} color="#FFFFFF" style={styles.icon} />}
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

interface OutlineButtonProps {
  title: string;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  onPress?: () => void;
  style?: object;
}

export function OutlineButton({ title, icon, onPress, style }: OutlineButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.outlineButton, style]}>
      {icon && <Ionicons name={icon} size={18} color="#FF6A1A" style={styles.icon} />}
      <Text style={styles.outlineText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FF6A1A',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  outlineButton: {
    borderWidth: 2,
    borderColor: '#FF6A1A',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  outlineText: {
    color: '#FF6A1A',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
