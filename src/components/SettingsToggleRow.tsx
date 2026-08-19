import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface SettingsToggleRowProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: boolean;
  onToggle: (value: boolean) => void;
  trailingText?: string;
}

export function SettingsToggleRow({ icon, label, value, onToggle, trailingText }: SettingsToggleRowProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { borderColor: colors.borderDefault }]}>
      <Ionicons name={icon} size={22} color={colors.textSecondary} style={styles.icon} />
      <Text style={[styles.label, { color: colors.textPrimary }]}>{label}</Text>
      {trailingText ? (
        <Text style={[styles.trailingText, { color: colors.textSecondary }]}>{trailingText}</Text>
      ) : (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: colors.borderDefault, true: colors.accentPrimary }}
          thumbColor={'#FFFFFF'}
          ios_backgroundColor={colors.borderDefault}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  icon: {
    marginRight: 14,
  },
  label: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  trailingText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
