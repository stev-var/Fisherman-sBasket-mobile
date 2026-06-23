import React, { useRef } from 'react';
import { StyleSheet, Text, View, Pressable, ViewStyle, TextStyle, ActivityIndicator, Animated } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  loading?: boolean;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  icon,
  style,
  textStyle,
  loading = false,
  disabled = false,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (disabled || loading) return;
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    if (disabled || loading) return;
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const getButtonStyles = (): ViewStyle[] => {
    const base: ViewStyle = styles.button;
    let specific: ViewStyle = {};

    switch (variant) {
      case 'primary':
        specific = styles.primary;
        break;
      case 'secondary':
        specific = styles.secondary;
        break;
      case 'outline':
        specific = styles.outline;
        break;
      case 'text':
        specific = styles.text;
        break;
    }

    if (disabled) {
      specific = {
        ...specific,
        opacity: 0.5,
        backgroundColor: variant === 'outline' || variant === 'text' ? 'transparent' : '#cbd5e1',
        borderColor: variant === 'outline' ? '#cbd5e1' : undefined,
      };
    }

    return [base, specific, style || {}];
  };

  const getTextStyle = (): TextStyle[] => {
    const base: TextStyle = styles.buttonText;
    let specific: TextStyle = {};

    switch (variant) {
      case 'primary':
        specific = styles.primaryText;
        break;
      case 'secondary':
        specific = styles.secondaryText;
        break;
      case 'outline':
        specific = styles.outlineText;
        break;
      case 'text':
        specific = styles.textText;
        break;
    }

    if (disabled) {
      specific = {
        ...specific,
        color: '#94a3b8',
      };
    }

    return [base, specific, textStyle || {}];
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={getButtonStyles()}
      >
        {loading ? (
          <ActivityIndicator 
            color={variant === 'outline' || variant === 'text' ? '#ff6b35' : '#ffffff'} 
            size="small" 
          />
        ) : (
          <View style={styles.content}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <Text style={getTextStyle()}>{title}</Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: 8,
  },
  primary: {
    backgroundColor: '#ff6b35', // Appetite Coral Orange
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  secondary: {
    backgroundColor: '#ffb703', // Golden Amber (Appetizing Fry)
    shadowColor: '#ffb703',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#ff6b35',
  },
  text: {
    backgroundColor: 'transparent',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  primaryText: {
    color: '#ffffff',
  },
  secondaryText: {
    color: '#0f172a', // Dark Navy text
  },
  outlineText: {
    color: '#ff6b35',
  },
  textText: {
    color: '#ff6b35',
    textDecorationLine: 'underline',
  },
});
