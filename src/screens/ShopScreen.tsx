import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity, Animated } from 'react-native';
import { PRODUCTS, Category } from '../data/products';
import { FishCard } from '../components/FishCard';
import { Search, SlidersHorizontal, ShoppingCart } from 'lucide-react-native';
import { useCart } from '../context/CartContext';

interface ShopScreenProps {
  setActiveTab: (tab: string) => void;
  onAuthRequired: (action: { product: any; quantity: number; cleaningOption: string }) => void;
}

export const ShopScreen: React.FC<ShopScreenProps> = ({ setActiveTab, onAuthRequired }) => {
  const { getCartItemCount, getCartTotal } = useCart();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  
  // Custom Toast notification states
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const toastOpacity = useState(new Animated.Value(0))[0];

  const categories: { label: string; value: Category }[] = [
    { label: 'All Catch', value: 'all' },
    { label: 'Daily Catch', value: 'daily' },
    { label: 'Premium', value: 'premium' },
    { label: 'Shellfish', value: 'shellfish' }
  ];

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    
    Animated.sequence([
      Animated.timing(toastOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(2000),
      Animated.timing(toastOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      })
    ]).start(() => {
      setToastVisible(false);
    });
  };

  // Filter products based on search query and category
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.localName.includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const cartCount = getCartItemCount();

  return (
    <View style={styles.container}>
      {/* Header Search bar */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Select Your Fish</Text>
        <View style={styles.searchBarRow}>
          <View style={styles.searchBox}>
            <Search size={18} color="#9ca3af" style={styles.searchIcon} />
            <TextInput
              placeholder="Search fish (e.g. Karimeen, Seer...)"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchInput}
              placeholderTextColor="#9ca3af"
            />
          </View>
          <TouchableOpacity style={styles.filterBtn} activeOpacity={0.7}>
            <SlidersHorizontal size={20} color="#ff6b35" />
          </TouchableOpacity>
        </View>

        {/* Category horizontal scroll */}
        <View style={styles.categoriesRow}>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <TouchableOpacity
                key={cat.value}
                onPress={() => setSelectedCategory(cat.value)}
                style={[
                  styles.categoryChip,
                  isSelected && styles.categoryChipSelected
                ]}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.categoryText,
                  isSelected && styles.categoryTextSelected
                ]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Products list */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        renderItem={({ item }) => (
          <FishCard product={item} onAddedNotification={showToast} onAuthRequired={onAuthRequired} />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No fish found matching your search.</Text>
            <TouchableOpacity onPress={() => { setSearchQuery(''); setSelectedCategory('all'); }} style={styles.resetBtn}>
              <Text style={styles.resetBtnText}>Clear Filters</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {/* Floating Cart bar if items exist */}
      {cartCount > 0 && (
        <TouchableOpacity 
          style={styles.floatingCart}
          onPress={() => setActiveTab('Cart')}
          activeOpacity={0.9}
        >
          <View style={styles.floatingCartLeft}>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.floatingCartTitle}>Items in Basket</Text>
              <Text style={styles.floatingCartSub}>Sunday morning sourcing booked</Text>
            </View>
          </View>
          <View style={styles.floatingCartRight}>
            <Text style={styles.floatingCartPrice}>₹{getCartTotal()}</Text>
            <ShoppingCart size={18} color="#ffffff" style={{ marginLeft: 6 }} />
          </View>
        </TouchableOpacity>
      )}

      {/* Toast Notification */}
      {toastVisible && (
        <Animated.View style={[styles.toast, { opacity: toastOpacity }]}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfbf7', // Soft warm sand-white
  },
  header: {
    backgroundColor: '#ffffff',
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: '#e5dec9',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 12,
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f2eb', // Warm sand background
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 44,
    borderWidth: 1,
    borderColor: '#e5dec9',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#0f172a',
    height: '100%',
    padding: 0,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f5f2eb',
    borderWidth: 1,
    borderColor: '#e5dec9',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  categoryChip: {
    backgroundColor: '#f5f2eb',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5dec9',
  },
  categoryChipSelected: {
    backgroundColor: '#ff6b35', // Spicy Coral
    borderColor: '#ff6b35',
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#555555',
  },
  categoryTextSelected: {
    color: '#ffffff',
  },
  listContainer: {
    padding: 10,
    paddingBottom: 110, // Leave room for floating cart
  },
  gridRow: {
    flexDirection: 'row',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 16,
  },
  resetBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#ff6b35',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  resetBtnText: {
    color: '#ff6b35',
    fontWeight: '700',
    fontSize: 13,
  },
  floatingCart: {
    position: 'absolute',
    bottom: 22,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.96)', // Translucent Deep Navy
    borderRadius: 30,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    shadowColor: '#ff6b35', // Glowing Spicy Coral Shadow
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  floatingCartLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartBadge: {
    backgroundColor: '#ff6b35', // Spicy Coral
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
  },
  floatingCartTitle: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  floatingCartSub: {
    color: '#ffb703', // Golden Amber
    fontSize: 10,
    fontWeight: '700',
  },
  floatingCartRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  floatingCartPrice: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  toast: {
    position: 'absolute',
    top: 50,
    left: 30,
    right: 30,
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },
  toastText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
});
