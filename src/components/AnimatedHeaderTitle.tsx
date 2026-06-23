import React, { useEffect, useRef } from 'react';
import { Animated, Text, View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Defs, LinearGradient, Stop, Line, Ellipse } from 'react-native-svg';

export const AnimatedHeaderTitle: React.FC = () => {
  // Main sequence animation values
  const hookY = useRef(new Animated.Value(-24)).current;
  const fishX = useRef(new Animated.Value(75)).current;
  const fishY = useRef(new Animated.Value(13)).current;
  const fishOpacity = useRef(new Animated.Value(0)).current;
  const shake = useRef(new Animated.Value(0)).current;

  // Concentric ripple animation values
  const rippleScale1 = useRef(new Animated.Value(0.2)).current;
  const rippleOpacity1 = useRef(new Animated.Value(0)).current;
  const rippleScale2 = useRef(new Animated.Value(0.2)).current;
  const rippleOpacity2 = useRef(new Animated.Value(0)).current;

  // Continuous swimming wiggle animation value
  const wiggleAnim = useRef(new Animated.Value(0)).current;

  // Loop the swimming wiggle continuously
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(wiggleAnim, {
          toValue: 1,
          duration: 120,
          useNativeDriver: true,
        }),
        Animated.timing(wiggleAnim, {
          toValue: -1,
          duration: 120,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, []);

  const startAnimation = () => {
    // Reset all values to initial states
    hookY.setValue(-24);
    fishX.setValue(75);
    fishY.setValue(13);
    fishOpacity.setValue(0);
    shake.setValue(0);
    rippleScale1.setValue(0.2);
    rippleOpacity1.setValue(0);
    rippleScale2.setValue(0.2);
    rippleOpacity2.setValue(0);

    Animated.sequence([
      // 1. Cast: Hook lowers down, fish swims in from right wiggling
      Animated.parallel([
        Animated.timing(hookY, {
          toValue: 2,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.delay(100),
          Animated.timing(fishOpacity, {
            toValue: 1,
            duration: 150,
            useNativeDriver: true,
          })
        ]),
        Animated.timing(fishX, {
          toValue: 32,
          duration: 1400,
          useNativeDriver: true,
        }),
      ]),

      // 2. The Bite: Shake + concentric water ripples
      Animated.parallel([
        // Shake rotation
        Animated.sequence([
          Animated.timing(shake, { toValue: 4, duration: 50, useNativeDriver: true }),
          Animated.timing(shake, { toValue: -4, duration: 50, useNativeDriver: true }),
          Animated.timing(shake, { toValue: 3, duration: 50, useNativeDriver: true }),
          Animated.timing(shake, { toValue: -3, duration: 50, useNativeDriver: true }),
          Animated.timing(shake, { toValue: 0, duration: 50, useNativeDriver: true }),
        ]),
        // Ripple Ring 1
        Animated.sequence([
          Animated.parallel([
            Animated.timing(rippleScale1, { toValue: 2.2, duration: 320, useNativeDriver: true }),
            Animated.timing(rippleOpacity1, { toValue: 1, duration: 60, useNativeDriver: true }),
          ]),
          Animated.timing(rippleOpacity1, { toValue: 0, duration: 260, useNativeDriver: true }),
        ]),
        // Ripple Ring 2 (delayed slightly for concentric effect)
        Animated.sequence([
          Animated.delay(100),
          Animated.parallel([
            Animated.timing(rippleScale2, { toValue: 1.8, duration: 320, useNativeDriver: true }),
            Animated.timing(rippleOpacity2, { toValue: 1, duration: 60, useNativeDriver: true }),
          ]),
          Animated.timing(rippleOpacity2, { toValue: 0, duration: 260, useNativeDriver: true }),
        ])
      ]),

      // Brief tension pause once hooked
      Animated.delay(250),

      // 3. Reel: Both hook and fish fly upwards out of the frame
      Animated.parallel([
        Animated.timing(hookY, {
          toValue: -28,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(fishY, {
          toValue: -18,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(fishOpacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),

      // 4. Standby pause before next cast
      Animated.delay(2500),
    ]).start(() => {
      startAnimation();
    });
  };

  useEffect(() => {
    startAnimation();
  }, []);

  // Interpolate animations
  const hookRotate = shake.interpolate({
    inputRange: [-4, 4],
    outputRange: ['-10deg', '10deg'],
  });

  const fishRotate = Animated.add(
    shake,
    wiggleAnim.interpolate({
      inputRange: [-1, 1],
      outputRange: [-6, 6]
    })
  ).interpolate({
    inputRange: [-10, 10],
    outputRange: ['-20deg', '20deg']
  });

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>
        Fisherman's <Text style={styles.highlightText}>Basket</Text>
      </Text>
      
      {/* Dynamic Svg Catch Animation Viewport */}
      <View style={styles.viewport}>
        
        {/* Background static Fisherman & Boat */}
        <Svg width="80" height="32" viewBox="0 0 80 32" style={StyleSheet.absoluteFill}>
          <Defs>
            <LinearGradient id="boatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor="#854d0e" />
              <Stop offset="100%" stopColor="#451a03" />
            </LinearGradient>
            <LinearGradient id="hatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor="#fef08a" />
              <Stop offset="100%" stopColor="#ca8a04" />
            </LinearGradient>
          </Defs>
          
          {/* Fisherman's Boat */}
          <Path d="M3,23 C5,26 21,26 23,23 Z" fill="url(#boatGrad)" />
          
          {/* Fisherman Torso */}
          <Path d="M10,23 C10,19 16,19 16,23 Z" fill="#1d4ed8" />
          
          {/* Fisherman Head */}
          <Circle cx="13" cy="17" r="2" fill="#ffedd5" />
          
          {/* Straw Hat */}
          <Path d="M10,16 C10,13 16,13 16,16 Z" fill="url(#hatGrad)" />
          <Ellipse cx="13" cy="16" rx="5" ry="1" fill="#f59e0b" />
          
          {/* Fishing Rod (Ends at X=32, Y=6) */}
          <Line x1="15" y1="21" x2="32" y2="6" stroke="#475569" strokeWidth="1.2" />
        </Svg>

        {/* Shiny Silver J-Hook (Aligned with rod tip at X=32) */}
        <Animated.View style={[
          styles.hookWrapper,
          { 
            transform: [
              { translateY: hookY },
              { rotate: hookRotate }
            ] 
          }
        ]}>
          <Svg width="8" height="20" viewBox="0 0 8 20">
            <Defs>
              <LinearGradient id="hookMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#f1f5f9" />
                <Stop offset="50%" stopColor="#94a3b8" />
                <Stop offset="100%" stopColor="#475569" />
              </LinearGradient>
            </Defs>
            {/* Fishing Line Attachment Thread */}
            <Line x1="4" y1="0" x2="4" y2="11" stroke="url(#hookMetal)" strokeWidth="1.2" />
            {/* The Hook Bend & Barb */}
            <Path 
              d="M4,11 C4,14 1.5,14 1.5,11 C1.5,9.5 3,8.5 3,8.5" 
              stroke="url(#hookMetal)" 
              strokeWidth="1.2" 
              fill="none" 
              strokeLinecap="round" 
            />
          </Svg>
        </Animated.View>

        {/* Wiggling Sea-Gold Fish */}
        <Animated.View style={[
          styles.fishWrapper,
          { 
            opacity: fishOpacity,
            transform: [
              { translateX: fishX },
              { translateY: fishY },
              { rotate: fishRotate }
            ] 
          }
        ]}>
          <Svg width="22" height="14" viewBox="0 0 22 14">
            <Defs>
              <LinearGradient id="fishGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <Stop offset="0%" stopColor="#ffb703" />
                <Stop offset="100%" stopColor="#ff6b35" />
              </LinearGradient>
            </Defs>
            {/* Sleek Streamlined Body */}
            <Path 
              d="M1.5,7 C5.5,2.5 13.5,1.5 18,6 C16.5,7.5 16.5,9.5 18,10 C13.5,14.5 5.5,13.5 1.5,7 Z" 
              fill="url(#fishGrad)" 
            />
            {/* Tail Fin */}
            <Path 
              d="M18,8 L21.5,11.5 L21.5,4.5 L18,8 Z" 
              fill="#ff6b35" 
            />
            {/* Eye details */}
            <Circle cx="5" cy="6" r="1" fill="#ffffff" />
            <Circle cx="5" cy="6" r="0.5" fill="#0f172a" />
          </Svg>
        </Animated.View>

        {/* Concentric Ripples (Aligned under rod tip at X=32) */}
        <Animated.View style={[
          styles.ripple,
          {
            opacity: rippleOpacity1,
            transform: [{ scale: rippleScale1 }]
          }
        ]} />
        
        <Animated.View style={[
          styles.ripple,
          {
            opacity: rippleOpacity2,
            transform: [{ scale: rippleScale2 }]
          }
        ]} />

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  highlightText: {
    color: '#ff6b35',
  },
  viewport: {
    width: 75,
    height: 32,
    position: 'relative',
    overflow: 'hidden',
    marginLeft: 6,
  },
  hookWrapper: {
    position: 'absolute',
    top: 6, // Starts from rod tip height
    left: 28, // Under the rod tip at X=32
    width: 8,
    height: 20,
    zIndex: 2,
  },
  fishWrapper: {
    position: 'absolute',
    left: 0,
    width: 22,
    height: 14,
    zIndex: 1,
  },
  ripple: {
    position: 'absolute',
    left: 28,
    top: 17, // At bite water level
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#38bdf8',
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    zIndex: 3,
  }
});
