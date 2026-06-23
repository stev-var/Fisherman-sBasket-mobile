import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { OrderCycleBanner } from '../components/OrderCycleBanner';
import { DELIVERY_AREAS } from '../data/locations';
import { ChevronDown, ChevronUp, Star, MapPin, ArrowRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const TESTIMONIALS = [
  {
    name: 'Benny Joseph',
    location: 'Chotty',
    rating: 5,
    comment: 'The fish is always so fresh! My family waits for Sunday just for the Fisherman Basket delivery. The Karimeen was exceptional!',
  },
  {
    name: 'Jincemon Scaria',
    location: 'Chotty',
    rating: 5,
    comment: 'Finally, no more early morning market trips! The quality is better than what I used to get, and it comes right to my doorstep.',
  },
  {
    name: 'Jibin Antony',
    location: 'Chotty',
    rating: 5,
    comment: 'Very reliable service. They always call before delivery and the fish is packed so well. Prices are also very fair.',
  }
];

interface HomeScreenProps {
  setActiveTab: (tab: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ setActiveTab }) => {
  const [expandedArea, setExpandedArea] = useState<string | null>(null);

  const toggleArea = (name: string) => {
    if (expandedArea === name) {
      setExpandedArea(null);
    } else {
      setExpandedArea(name);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Banner */}
      <View style={styles.hero}>
        <View style={styles.heroOverlay}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1545816250-e12bedba42ba?w=800&auto=format&fit=crop&q=80' }} 
            style={styles.heroImage}
          />
          <View style={styles.heroContent}>
            <Text style={styles.heroSubtitle}>Harbour-Fresh Sunday Deliveries</Text>
            <Text style={styles.heroTitle}>Fisherman's{"\n"}Basket</Text>
            <Text style={styles.heroDescription}>
              Cleaned, packed, and delivered to your doorstep in Kottayam district.
            </Text>
            
            <TouchableOpacity 
              style={styles.heroBtn} 
              onPress={() => setActiveTab('Shop')}
              activeOpacity={0.8}
            >
              <Text style={styles.heroBtnText}>Order Fresh Fish</Text>
              <ArrowRight size={18} color="#ffffff" style={styles.heroBtnIcon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        {/* Order Cycle Info */}
        <OrderCycleBanner />

        {/* Delivery Locations */}
        <View style={styles.sectionHeader}>
          <MapPin size={20} color="#ff6b35" />
          <Text style={styles.sectionTitle}>Delivery Locations</Text>
        </View>
        <Text style={styles.sectionSub}>We currently deliver fresh fish to the following areas in Kottayam District, Kerala:</Text>

        <View style={styles.locationsContainer}>
          {DELIVERY_AREAS.map((area) => {
            const isExpanded = expandedArea === area.name;
            return (
              <View key={area.name} style={styles.locationCard}>
                <TouchableOpacity
                  onPress={() => toggleArea(area.name)}
                  style={styles.locationHeader}
                  activeOpacity={0.7}
                >
                  <View>
                    <Text style={styles.locationName}>{area.name}</Text>
                    <Text style={styles.locationDesc}>{area.description}</Text>
                  </View>
                  {isExpanded ? <ChevronUp size={20} color="#ff6b35" /> : <ChevronDown size={20} color="#ff6b35" />}
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.subAreasContainer}>
                    <Text style={styles.subAreaTitle}>We Deliver To:</Text>
                    <View style={styles.chipsContainer}>
                      {area.subAreas.map((sub) => (
                        <View key={sub} style={styles.chip}>
                          <Text style={styles.chipText}>{sub}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {/* Testimonials */}
        <View style={styles.sectionHeader}>
          <Star size={20} color="#ff6b35" />
          <Text style={styles.sectionTitle}>What Customers Say</Text>
        </View>
        
        <ScrollView 
          horizontal 
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.testimonialsScroll}
        >
          {TESTIMONIALS.map((t, idx) => (
            <View key={idx} style={styles.testimonialCard}>
              <View style={styles.starsRow}>
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} color="#e76f51" fill="#e76f51" style={styles.starIcon} />
                ))}
              </View>
              <Text style={styles.comment}>"{t.comment}"</Text>
              <View style={styles.userRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{t.name.split(' ').map(n=>n[0]).join('')}</Text>
                </View>
                <View>
                  <Text style={styles.username}>{t.name}</Text>
                  <Text style={styles.userloc}>{t.location}, Kerala</Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.footerNote}>
          <Text style={styles.footerText}>🐟 Fisherman's Basket © 2026</Text>
          <Text style={styles.footerSub}>Quality over quantity, fresh from the boat.</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfbf7', // Warm sand-white
  },
  hero: {
    height: 320,
    backgroundColor: '#ff6b35', // Spicy Coral
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(255, 107, 53, 0.75)', // Spicy Coral Translucent overlay
  },
  heroImage: {
    ...StyleSheet.absoluteFill,
    opacity: 0.45,
    resizeMode: 'cover',
  },
  heroContent: {
    padding: 24,
    justifyContent: 'flex-end',
    height: '100%',
  },
  heroSubtitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#ffb703', // Golden Amber Subtitle
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: 42,
    marginBottom: 8,
  },
  heroDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.95)',
    lineHeight: 20,
    marginBottom: 16,
    maxWidth: '85%',
  },
  heroBtn: {
    backgroundColor: '#ffb703', // Golden Amber Button
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    shadowColor: '#ffb703',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  heroBtnText: {
    color: '#0f172a', // Deep Navy text for contrast
    fontWeight: '800',
    fontSize: 14,
  },
  heroBtnIcon: {
    marginLeft: 6,
  },
  body: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    marginLeft: 8,
  },
  sectionSub: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 18,
    marginBottom: 16,
  },
  locationsContainer: {
    marginBottom: 28,
  },
  locationCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    marginBottom: 10,
    overflow: 'hidden',
  },
  locationHeader: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 2,
  },
  locationDesc: {
    fontSize: 12,
    color: '#666666',
  },
  subAreasContainer: {
    backgroundColor: '#fdfbf7',
    borderTopWidth: 1,
    borderColor: '#f1ebd9',
    padding: 16,
  },
  subAreaTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#666666',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5dec9',
    borderRadius: 16,
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginRight: 6,
    marginBottom: 6,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0f172a',
  },
  testimonialsScroll: {
    paddingVertical: 8,
    paddingRight: 20,
  },
  testimonialCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    padding: 18,
    width: width - 56,
    marginRight: 16,
    shadowColor: '#ff6b35',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  starsRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  starIcon: {
    marginRight: 3,
  },
  comment: {
    fontSize: 14,
    color: '#444444',
    lineHeight: 20,
    fontStyle: 'italic',
    marginBottom: 16,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f5f2eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e5dec9',
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#ff6b35',
  },
  username: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  userloc: {
    fontSize: 11,
    color: '#666666',
  },
  footerNote: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  footerSub: {
    fontSize: 11,
    color: '#666666',
  },
});
