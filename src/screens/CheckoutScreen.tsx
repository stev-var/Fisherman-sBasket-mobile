import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, TouchableOpacity, Linking, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { DELIVERY_AREAS, ORDER_CYCLE_INFO } from '../data/locations';
import { CartItem } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Send, Phone, MapPin, User, FileText } from 'lucide-react-native';

interface CheckoutScreenProps {
  cart: CartItem[];
  total: number;
  onBack: () => void;
  onOrderSuccess: () => void;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ cart, total, onBack, onOrderSuccess }) => {
  const { user } = useAuth();
  const [name, setName] = useState(user ? user.name : '');
  const [phone, setPhone] = useState(user ? user.phone : '');
  const [selectedArea, setSelectedArea] = useState(user?.deliveryArea || DELIVERY_AREAS[0].name);
  const [selectedSubArea, setSelectedSubArea] = useState(user?.deliverySubArea || DELIVERY_AREAS[0].subAreas[0]);
  const [address, setAddress] = useState(user?.address || '');
  const [notes, setNotes] = useState('');

  // Update sub-area options when primary delivery area changes
  useEffect(() => {
    const areaObject = DELIVERY_AREAS.find((a) => a.name === selectedArea);
    if (areaObject && areaObject.subAreas.length > 0) {
      if (!areaObject.subAreas.includes(selectedSubArea)) {
        setSelectedSubArea(areaObject.subAreas[0]);
      }
    }
  }, [selectedArea]);

  const validateForm = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter your full name.');
      return false;
    }
    if (!phone.trim() || phone.length < 10) {
      Alert.alert('Validation Error', 'Please enter a valid 10-digit phone number.');
      return false;
    }
    if (!address.trim()) {
      Alert.alert('Validation Error', 'Please enter your detailed delivery address.');
      return false;
    }
    return true;
  };

  const handlePlaceOrder = () => {
    if (!validateForm()) return;

    // 1. Format order text
    let orderDetailsText = '';
    cart.forEach((item, index) => {
      const itemSubtotal = item.product.price * item.quantity;
      orderDetailsText += `${index + 1}. *${item.product.name}* (${item.quantity} ${item.product.unit === '500g' ? '500g unit(s)' : 'kg'})\n`;
      orderDetailsText += `   - Cleaning: ${item.cleaningOption}\n`;
      orderDetailsText += `   - Price: ₹${item.product.price} / ${item.product.unit}\n`;
      orderDetailsText += `   - Subtotal: ₹${itemSubtotal}\n\n`;
    });

    const finalMessage = 
`🐟 *FISHERMAN'S BASKET ORDER* 🐟
-----------------------------------------
*Customer Details:*
• Name: ${name.trim()}
• Phone: ${phone.trim()}
• Delivery Area: ${selectedArea} (${selectedSubArea})
• Address: ${address.trim()}
${notes.trim() ? `• Instructions: ${notes.trim()}\n` : ''}
*Order Items:*
${orderDetailsText}-----------------------------------------
*Subtotal:* ₹${total}
*Delivery Fee:* FREE
*Packaging:* Cleaned, Steaked & Packed
*Total Order Value:* *₹${total}*
-----------------------------------------
Please confirm this order for Sunday's delivery!`;

    // 2. Encode message and open WhatsApp URL
    const encodedMessage = encodeURIComponent(finalMessage);
    const whatsappUrl = `https://wa.me/${ORDER_CYCLE_INFO.contactNumber.replace('+', '')}?text=${encodedMessage}`;

    Linking.canOpenURL(whatsappUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(whatsappUrl);
          onOrderSuccess();
        } else {
          // Open in browser fallback
          Linking.openURL(whatsappUrl);
          onOrderSuccess();
        }
      })
      .catch((err) => {
        Alert.alert('Error', 'Could not redirect to WhatsApp. Please check if WhatsApp is installed.');
        console.error('An error occurred opening WhatsApp', err);
      });
  };

  const currentAreaObj = DELIVERY_AREAS.find((a) => a.name === selectedArea);

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.7}>
          <ArrowLeft size={20} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delivery Details</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
        {/* Name input */}
        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <User size={16} color="#ff6b35" />
            <Text style={styles.label}>Full Name *</Text>
          </View>
          <TextInput
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
            style={styles.input}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Phone input */}
        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <Phone size={16} color="#ff6b35" />
            <Text style={styles.label}>Phone Number *</Text>
          </View>
          <TextInput
            placeholder="10-digit mobile number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
            maxLength={15}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Delivery Area selection */}
        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <MapPin size={16} color="#ff6b35" />
            <Text style={styles.label}>Select Delivery Area *</Text>
          </View>
          <View style={styles.selectorRow}>
            {DELIVERY_AREAS.map((area) => {
              const isSelected = selectedArea === area.name;
              return (
                <TouchableOpacity
                  key={area.name}
                  onPress={() => setSelectedArea(area.name)}
                  style={[
                    styles.selectorChip,
                    isSelected && styles.selectorChipSelected
                  ]}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.selectorChipText,
                    isSelected && styles.selectorChipTextSelected
                  ]}>
                    {area.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Delivery Sub-area selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.subLabel}>Choose Nearest Locality/Spot *</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.subAreasScroll}
          >
            {currentAreaObj?.subAreas.map((sub) => {
              const isSelected = selectedSubArea === sub;
              return (
                <TouchableOpacity
                  key={sub}
                  onPress={() => setSelectedSubArea(sub)}
                  style={[
                    styles.subChip,
                    isSelected && styles.subChipSelected
                  ]}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.subChipText,
                    isSelected && styles.subChipTextSelected
                  ]}>
                    {sub}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Address input */}
        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <MapPin size={16} color="#ff6b35" />
            <Text style={styles.label}>Detailed Home Address *</Text>
          </View>
          <TextInput
            placeholder="House name, landmark, street detail..."
            value={address}
            onChangeText={setAddress}
            multiline
            numberOfLines={3}
            style={[styles.input, styles.multilineInput]}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Delivery Notes */}
        <View style={styles.inputGroup}>
          <View style={styles.labelRow}>
            <FileText size={16} color="#ff6b35" />
            <Text style={styles.label}>Delivery Instructions (Optional)</Text>
          </View>
          <TextInput
            placeholder="E.g., clean with turmeric, call before arrival, etc."
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={2}
            style={[styles.input, styles.multilineInput]}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Price Breakdowns */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>₹{total}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Cleaning & Packing</Text>
            <Text style={[styles.summaryValue, { color: '#8edcc6', fontWeight: '700' }]}>FREE</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Doorstep Delivery</Text>
            <Text style={[styles.summaryValue, { color: '#8edcc6', fontWeight: '700' }]}>FREE</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{total}</Text>
          </View>
        </View>

        {/* Submit button */}
        <TouchableOpacity 
          style={styles.submitBtn} 
          onPress={handlePlaceOrder}
          activeOpacity={0.8}
        >
          <Send size={18} color="#ffffff" style={styles.submitIcon} />
          <Text style={styles.submitText}>Submit Order on WhatsApp</Text>
        </TouchableOpacity>
        <Text style={styles.disclaimer}>
          Clicking will open WhatsApp to send your order. Delivery occurs on Sunday morning. Payment via Cash on Delivery or UPI.
        </Text>
        
        {/* Extra spacing for keyboard scroll */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfbf7',
  },
  header: {
    backgroundColor: '#ffffff',
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#f1ebd9',
  },
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  formContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginLeft: 6,
  },
  subLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#666666',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f1ebd9',
    borderRadius: 10,
    paddingHorizontal: 16,
    height: 48,
    fontSize: 14,
    color: '#0f172a',
  },
  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  selectorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  selectorChip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f1ebd9',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  selectorChipSelected: {
    backgroundColor: '#ff6b35',
    borderColor: '#ff6b35',
  },
  selectorChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0f172a',
  },
  selectorChipTextSelected: {
    color: '#ffffff',
    fontWeight: '700',
  },
  subAreasScroll: {
    paddingBottom: 4,
  },
  subChip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f1ebd9',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginRight: 6,
  },
  subChipSelected: {
    backgroundColor: '#ff6b35',
    borderColor: '#ff6b35',
  },
  subChipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#0f172a',
  },
  subChipTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    padding: 16,
    marginBottom: 24,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 13,
    color: '#666666',
  },
  summaryValue: {
    fontSize: 13,
    color: '#0f172a',
    fontWeight: '600',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#e76f51',
  },
  submitBtn: {
    backgroundColor: '#ff6b35',
    height: 54,
    borderRadius: 27,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 12,
  },
  submitIcon: {
    marginRight: 8,
  },
  submitText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  disclaimer: {
    fontSize: 11,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 16,
    paddingHorizontal: 16,
  },
});
