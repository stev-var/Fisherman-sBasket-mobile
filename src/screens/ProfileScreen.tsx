import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { DELIVERY_AREAS } from '../data/locations';
import { useAuth } from '../context/AuthContext';
import { User, Phone, MapPin, Save, LogIn } from 'lucide-react-native';

interface ProfileScreenProps {
  onSignInPress: () => void;
  onSaveSuccess?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onSignInPress, onSaveSuccess }) => {
  const { user, updateUser } = useAuth();
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedArea, setSelectedArea] = useState(DELIVERY_AREAS[0].name);
  const [selectedSubArea, setSelectedSubArea] = useState(DELIVERY_AREAS[0].subAreas[0]);
  const [address, setAddress] = useState('');

  // Load user data when component mounts or user changes
  useEffect(() => {
    if (user) {
      setName(user.name);
      setPhone(user.phone);
      if (user.deliveryArea) {
        setSelectedArea(user.deliveryArea);
      }
      if (user.deliverySubArea) {
        setSelectedSubArea(user.deliverySubArea);
      }
      if (user.address) {
        setAddress(user.address);
      }
    }
  }, [user]);

  // Update sub-area options when primary delivery area changes
  useEffect(() => {
    const areaObject = DELIVERY_AREAS.find((a) => a.name === selectedArea);
    if (areaObject && areaObject.subAreas.length > 0) {
      // Only set to first if the currently selected subarea doesn't belong to the newly selected area
      if (!areaObject.subAreas.includes(selectedSubArea)) {
        setSelectedSubArea(areaObject.subAreas[0]);
      }
    }
  }, [selectedArea]);

  const validateForm = () => {
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Please enter your name.');
      return false;
    }
    if (!phone.trim() || phone.length < 10) {
      Alert.alert('Validation Error', 'Please enter a valid 10-digit phone number.');
      return false;
    }
    if (!address.trim()) {
      Alert.alert('Validation Error', 'Please enter your detailed home address.');
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    updateUser({
      name: name.trim(),
      phone: phone.trim(),
      deliveryArea: selectedArea,
      deliverySubArea: selectedSubArea,
      address: address.trim(),
    });

    Alert.alert('Success', 'Your personal details and delivery address have been updated!');
    if (onSaveSuccess) {
      onSaveSuccess();
    }
  };

  if (!user) {
    return (
      <View style={styles.guestContainer}>
        <View style={styles.guestCard}>
          <User size={48} color="#ff6b35" style={styles.guestIcon} />
          <Text style={styles.guestTitle}>Guest Mode</Text>
          <Text style={styles.guestText}>
            You are browsing as a guest. Please sign in to save your personal details and delivery address for faster checkout.
          </Text>
          <TouchableOpacity 
            style={styles.signInBtn} 
            onPress={onSignInPress}
            activeOpacity={0.8}
          >
            <LogIn size={18} color="#ffffff" style={styles.btnIcon} />
            <Text style={styles.signInText}>Sign In / Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const currentAreaObj = DELIVERY_AREAS.find((a) => a.name === selectedArea);

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Personal Details & Address</Text>
        <Text style={styles.subtitle}>These details pre-populate your checkout form for one-tap ordering.</Text>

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
            <Text style={styles.label}>Default Delivery Area *</Text>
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
          <Text style={styles.subLabel}>Default Locality / Spot *</Text>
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

        {/* Save button */}
        <TouchableOpacity 
          style={styles.saveBtn} 
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <Save size={18} color="#ffffff" style={styles.btnIcon} />
          <Text style={styles.saveText}>Save Profile Details</Text>
        </TouchableOpacity>
        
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
  formContainer: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 18,
    marginBottom: 24,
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
  saveBtn: {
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
    marginTop: 10,
    marginBottom: 30,
  },
  btnIcon: {
    marginRight: 8,
  },
  saveText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  guestContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fdfbf7',
  },
  guestCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    padding: 24,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  guestIcon: {
    marginBottom: 16,
  },
  guestTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  guestText: {
    fontSize: 14,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  signInBtn: {
    backgroundColor: '#ff6b35',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  signInText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});
