import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { useCart } from '../context/CartContext';
import { CheckoutScreen } from './CheckoutScreen';
import { Trash2, Plus, Minus, ShoppingBag, CheckCircle, ArrowRight } from 'lucide-react-native';

interface CartScreenProps {
  setActiveTab: (tab: string) => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({ setActiveTab }) => {
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = getCartTotal();

  const handleOrderSuccess = () => {
    clearCart();
    setIsCheckingOut(false);
    setOrderPlaced(true);
  };

  const handleBackToShop = () => {
    setOrderPlaced(false);
    setActiveTab('Shop');
  };

  // 1. Success Screen View
  if (orderPlaced) {
    return (
      <View style={styles.successContainer}>
        <CheckCircle size={80} color="#8edcc6" style={styles.successIcon} />
        <Text style={styles.successTitle}>Order Sent!</Text>
        <Text style={styles.successMessage}>
          Your order has been compiled and redirected to our WhatsApp line. We will contact you to confirm Sunday's delivery!
        </Text>
        
        <TouchableOpacity 
          style={styles.successBtn} 
          onPress={handleBackToShop}
          activeOpacity={0.8}
        >
          <Text style={styles.successBtnText}>Continue Shopping</Text>
          <ArrowRight size={18} color="#ffffff" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>
    );
  }

  // 2. Checkout Sub-view
  if (isCheckingOut) {
    return (
      <CheckoutScreen
        cart={cart}
        total={total}
        onBack={() => setIsCheckingOut(false)}
        onOrderSuccess={handleOrderSuccess}
      />
    );
  }

  // 3. Empty Basket View
  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <ShoppingBag size={70} color="#9ca3af" style={{ marginBottom: 16 }} />
        <Text style={styles.emptyTitle}>Your Basket is Empty</Text>
        <Text style={styles.emptyMessage}>
          Browse our collection of fresh, harbour-sourced fish and build your order for this Sunday!
        </Text>
        <TouchableOpacity 
          style={styles.browseBtn} 
          onPress={() => setActiveTab('Shop')}
          activeOpacity={0.8}
        >
          <Text style={styles.browseBtnText}>Browse Fish Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 4. Cart List View
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Shopping Basket</Text>
        <TouchableOpacity onPress={clearCart} style={styles.clearBtn} activeOpacity={0.7}>
          <Text style={styles.clearBtnText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={cart}
        keyExtractor={(item, index) => `${item.product.id}-${item.cleaningOption}-${index}`}
        renderItem={({ item }) => {
          const itemSubtotal = item.product.price * item.quantity;
          const step = item.product.unit === '500g' ? 1.0 : 0.5;

          return (
            <View style={styles.cartCard}>
              <Image source={{ uri: item.product.imageUrl }} style={styles.itemImage} />
              
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.product.name}</Text>
                <Text style={styles.itemCleaning}>Clean: {item.cleaningOption}</Text>
                <Text style={styles.itemPrice}>₹{item.product.price} / {item.product.unit}</Text>
                
                {/* Quantity Controls */}
                <View style={styles.quantityRow}>
                  <TouchableOpacity 
                    onPress={() => updateQuantity(item.product.id, item.cleaningOption, item.quantity - step)}
                    style={styles.qtyBtn}
                    activeOpacity={0.7}
                  >
                    <Minus size={14} color="#ff6b35" />
                  </TouchableOpacity>
                  <Text style={styles.qtyValue}>{item.quantity} {item.product.unit}</Text>
                  <TouchableOpacity 
                    onPress={() => updateQuantity(item.product.id, item.cleaningOption, item.quantity + step)}
                    style={styles.qtyBtn}
                    activeOpacity={0.7}
                  >
                    <Plus size={14} color="#ff6b35" />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.rightColumn}>
                <TouchableOpacity 
                  onPress={() => removeFromCart(item.product.id, item.cleaningOption)}
                  style={styles.deleteBtn}
                  activeOpacity={0.7}
                >
                  <Trash2 size={16} color="#ef4444" />
                </TouchableOpacity>
                <Text style={styles.itemSubtotal}>₹{itemSubtotal}</Text>
              </View>
            </View>
          );
        }}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Bill summary and checkout */}
      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>₹{total}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery (Sunday Morning)</Text>
          <Text style={[styles.summaryValue, { color: '#8edcc6' }]}>FREE</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>₹{total}</Text>
        </View>

        <TouchableOpacity 
          style={styles.checkoutBtn} 
          onPress={() => setIsCheckingOut(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
          <ArrowRight size={18} color="#ffffff" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfbf7',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#f1ebd9',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
  },
  clearBtnText: {
    color: '#ef4444',
    fontSize: 13,
    fontWeight: '700',
  },
  clearBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  listContainer: {
    padding: 20,
  },
  cartCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 2,
  },
  itemCleaning: {
    fontSize: 11,
    color: '#666666',
    fontWeight: '600',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '500',
    marginBottom: 8,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fdfbf7',
    borderWidth: 1,
    borderColor: '#f1ebd9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0f172a',
    marginHorizontal: 8,
  },
  rightColumn: {
    alignItems: 'flex-end',
    height: '100%',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  deleteBtn: {
    padding: 6,
  },
  itemSubtotal: {
    fontSize: 16,
    fontWeight: '800',
    color: '#e76f51',
    marginTop: 18,
  },
  footer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#f1ebd9',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 5,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  summaryLabel: {
    fontSize: 13,
    color: '#666666',
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0f172a',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#e76f51',
  },
  checkoutBtn: {
    backgroundColor: '#ff6b35',
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  checkoutBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fdfbf7',
    padding: 30,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
    maxWidth: '85%',
  },
  browseBtn: {
    backgroundColor: '#ff6b35',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  browseBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    padding: 30,
  },
  successIcon: {
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 12,
  },
  successMessage: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
    maxWidth: '85%',
  },
  successBtn: {
    backgroundColor: '#ff6b35',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  successBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
});
