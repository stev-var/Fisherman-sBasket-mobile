import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Animated, Pressable } from 'react-native';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Minus, Check, ShoppingBag } from 'lucide-react-native';

interface FishCardProps {
  product: Product;
  onAddedNotification?: (message: string) => void;
  onAuthRequired?: (action: { product: Product; quantity: number; cleaningOption: string }) => void;
}

export const FishCard: React.FC<FishCardProps> = ({ product, onAddedNotification, onAuthRequired }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [quantity, setQuantity] = useState<number>(product.unit === '500g' ? 1.0 : 1.0);
  const [selectedCleaning, setSelectedCleaning] = useState<string>(product.cleaningOptions[0]);

  // Spring scale animations for button presses
  const cardScale = useRef(new Animated.Value(1)).current;
  const btnScale = useRef(new Animated.Value(1)).current;

  // Mount fade-in and slide-up animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(25)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        friction: 8,
        tension: 45,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  const step = product.unit === '500g' ? 1.0 : 0.5;
  const unitLabel = product.unit;

  const animateCardPress = (toVal: number) => {
    Animated.spring(cardScale, {
      toValue: toVal,
      useNativeDriver: true,
      tension: 100,
      friction: 6,
    }).start();
  };

  const animateButtonPress = (toVal: number) => {
    Animated.spring(btnScale, {
      toValue: toVal,
      useNativeDriver: true,
      tension: 120,
      friction: 5,
    }).start();
  };

  const increment = () => {
    setQuantity((prev) => parseFloat((prev + step).toFixed(1)));
  };

  const decrement = () => {
    setQuantity((prev) => {
      if (prev <= step) return step;
      return parseFloat((prev - step).toFixed(1));
    });
  };

  const handleAddToCart = () => {
    animateButtonPress(0.92);
    setTimeout(() => {
      animateButtonPress(1.0);
      if (user) {
        addToCart(product, quantity, selectedCleaning);
        if (onAddedNotification) {
          onAddedNotification(`Added ${quantity} ${unitLabel} of ${product.name} to Cart!`);
        }
      } else {
        if (onAuthRequired) {
          onAuthRequired({ product, quantity, cleaningOption: selectedCleaning });
        }
      }
    }, 100);
  };

  return (
    <Animated.View style={[
      styles.card, 
      { 
        opacity: fadeAnim,
        transform: [
          { scale: cardScale },
          { translateY: translateY }
        ] 
      }
    ]}>
      <Pressable
        onPressIn={() => animateCardPress(0.98)}
        onPressOut={() => animateCardPress(1.0)}
        style={styles.cardPressable}
      >
        {/* Product Image */}
        <Image source={{ uri: product.imageUrl }} style={styles.image} />
        
        {/* Category Badge */}
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeText}>
            {product.category === 'premium' ? '👑 Premium' : product.category === 'shellfish' ? '🦐 Shellfish' : '🐟 Fresh Catch'}
          </Text>
        </View>

        <View style={styles.content}>
          {/* Title Row */}
          <View style={styles.titleRow}>
            <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
            <Text style={styles.localName} numberOfLines={1}>{product.localName}</Text>
          </View>

          {/* Description */}
          <Text style={styles.description} numberOfLines={2}>
            {product.description}
          </Text>

          {/* Price tags - Vibrant Spicy Coral */}
          <View style={styles.priceRow}>
            <Text style={styles.priceSymbol}>₹</Text>
            <Text style={styles.priceValue}>{product.price}</Text>
            <Text style={styles.priceUnit}>/{product.unit}</Text>
          </View>

          {/* Cleaning Selection */}
          <Text style={styles.sectionTitle}>Prep Style:</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.cleaningScroll}
          >
            {product.cleaningOptions.map((option) => {
              const isSelected = selectedCleaning === option;
              return (
                <TouchableOpacity
                  key={option}
                  onPress={() => setSelectedCleaning(option)}
                  style={[
                    styles.optionChip,
                    isSelected && styles.optionChipSelected
                  ]}
                  activeOpacity={0.7}
                >
                  {isSelected && <Check size={10} color="#ffffff" style={styles.checkIcon} />}
                  <Text style={[
                    styles.optionText,
                    isSelected && styles.optionTextSelected
                  ]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Actions - Quantity Controls & Add Button stacked vertically */}
          <View style={styles.actionRow}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity onPress={decrement} style={styles.qtyButton} activeOpacity={0.7}>
                <Minus size={12} color="#ff6b35" />
              </TouchableOpacity>
              <View style={styles.qtyValueContainer}>
                <Text style={styles.qtyValue}>{quantity}</Text>
                <Text style={styles.qtyUnit}>{unitLabel}</Text>
              </View>
              <TouchableOpacity onPress={increment} style={styles.qtyButton} activeOpacity={0.7}>
                <Plus size={12} color="#ff6b35" />
              </TouchableOpacity>
            </View>

            <Animated.View style={{ transform: [{ scale: btnScale }], width: '100%', marginTop: 6 }}>
              <TouchableOpacity 
                onPress={handleAddToCart} 
                style={styles.addToCartBtn} 
                activeOpacity={0.8}
              >
                <ShoppingBag size={12} color="#ffffff" style={styles.cartIcon} />
                <Text style={styles.addToCartText}>Add to Cart</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    flex: 1,
    margin: 6,
    borderWidth: 1,
    borderColor: '#f1ebd9', // Warm border
    shadowColor: '#ff6b35', // Soft warm coral shadows
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardPressable: {
    width: '100%',
  },
  image: {
    width: '100%',
    height: 110,
    resizeMode: 'cover',
  },
  badgeContainer: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.85)', // Deep Navy background
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '800',
  },
  content: {
    padding: 10,
    backgroundColor: '#fdfbf7', // Soft warm sand-white
  },
  titleRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0f172a', // Deep Navy
  },
  localName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ff6b35', // Spicy Coral Accent
    marginTop: 1,
  },
  description: {
    fontSize: 11,
    color: '#555555',
    lineHeight: 14,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  priceSymbol: {
    fontSize: 11,
    fontWeight: '800',
    color: '#ff6b35', // Spicy Coral
  },
  priceValue: {
    fontSize: 17,
    fontWeight: '900',
    color: '#ff6b35', // Spicy Coral
  },
  priceUnit: {
    fontSize: 10,
    color: '#555555',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: '800',
    color: '#0f172a',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  cleaningScroll: {
    paddingBottom: 6,
  },
  optionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f2eb', // Warm sand background
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    marginRight: 4,
    borderWidth: 1,
    borderColor: '#e5dec9',
  },
  optionChipSelected: {
    backgroundColor: '#ff6b35', // Spicy Coral Selected
    borderColor: '#ff6b35',
  },
  checkIcon: {
    marginRight: 2,
  },
  optionText: {
    fontSize: 9,
    color: '#0f172a',
    fontWeight: '600',
  },
  optionTextSelected: {
    color: '#ffffff',
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'column',
    alignItems: 'stretch',
    marginTop: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f2eb',
    borderRadius: 16,
    padding: 2,
    borderWidth: 1,
    borderColor: '#e5dec9',
    width: '100%',
    height: 32,
    justifyContent: 'space-between',
  },
  qtyButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  qtyValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0f172a',
  },
  qtyUnit: {
    fontSize: 9,
    color: '#555555',
    fontWeight: '700',
    marginLeft: 1,
  },
  addToCartBtn: {
    backgroundColor: '#ff6b35', // Spicy Coral
    borderRadius: 16,
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  cartIcon: {
    marginRight: 4,
  },
  addToCartText: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: 11,
  },
});
