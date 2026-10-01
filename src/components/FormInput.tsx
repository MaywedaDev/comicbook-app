import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

interface FormInputProps extends TextInputProps {
  label: string;
  leadingIcon?: React.ComponentProps<typeof Ionicons>['name'];
  isPassword?: boolean;
  optional?: boolean;
  helperText?: string;
  maxLength?: number;
  showCharCount?: boolean;
}

export function FormInput({
  label,
  leadingIcon,
  isPassword = false,
  optional = false,
  helperText,
  maxLength,
  showCharCount = false,
  value,
  onChangeText,
  multiline = false,
  ...props
}: FormInputProps) {
  const { colors, isDark } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const currentLength = value ? value.length : 0;

  return (
    <View className="w-full mb-[14px]">
      {/* Label Row */}
      <View className="flex-row items-center justify-between mb-[8px]">
        <Text className="text-[13px] font-bold text-textPrimary tracking-[0.2px]">
          {label}
        </Text>
        {optional && (
          <Text className="text-[12px] text-textSecondary font-regular">
            Optional
          </Text>
        )}
      </View>

      {/* Input Box */}
      <View
        className={`w-full rounded-[12px] px-[14px] flex-row items-center ${
          multiline ? 'h-[100px] items-start py-[14px]' : 'h-[50px]'
        }`}
        style={{
          backgroundColor: isDark ? '#18181C' : '#F5F0E8',
          borderWidth: 1,
          borderColor: isFocused ? colors.accentPrimary : isDark ? '#2A2A30' : '#E5DDD0',
        }}
      >
        {leadingIcon && (
          <Ionicons
            name={leadingIcon}
            size={18}
            color={isFocused ? colors.accentPrimary : colors.textSecondary}
            style={{ marginRight: 10, marginTop: multiline ? 2 : 0 }}
          />
        )}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={isPassword && !showPassword}
          multiline={multiline}
          maxLength={maxLength}
          textAlignVertical={multiline ? 'top' : 'center'}
          placeholderTextColor={colors.textSecondary}
          className="flex-1 text-[14px] text-textPrimary h-full"
          style={{
            paddingVertical: 0,
            fontSize: 14,
            color: colors.textPrimary,
          }}
          {...props}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            className="ml-[8px]"
          >
            <Ionicons
              name={showPassword ? 'eye-outline' : 'eye-off-outline'}
              size={18}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Helper text / Character count row */}
      {(helperText || showCharCount) && (
        <View className="flex-row items-center justify-between mt-[6px] px-[2px]">
          {helperText ? (
            <Text className="text-[12px] text-textSecondary flex-1 mr-[8px]">
              {helperText}
            </Text>
          ) : (
            <View />
          )}

          {showCharCount && maxLength ? (
            <Text className="text-[11px] text-textSecondary font-regular">
              {currentLength} / {maxLength}
            </Text>
          ) : null}
        </View>
      )}
    </View>
  );
}
