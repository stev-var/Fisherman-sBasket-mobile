import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Clock, Calendar, Truck } from 'lucide-react-native';

export const OrderCycleBanner: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Clock size={18} color="#ffffff" style={styles.headerIcon} />
        <Text style={styles.headerTitle}>Weekly Sourcing Cycle</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.step}>
          <Calendar size={18} color="#e76f51" style={styles.stepIcon} />
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Book by Saturday 8:00 PM</Text>
            <Text style={styles.stepDesc}>Place orders anytime during the week. Bookings close Saturday night.</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.step}>
          <Calendar size={18} color="#ff6b35" style={styles.stepIcon} />
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Harbour Sourced Sunday</Text>
            <Text style={styles.stepDesc}>We visit the harbour Sunday at 5:30 AM to hand-pick your catch fresh.</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.step}>
          <Truck size={18} color="#8edcc6" style={styles.stepIcon} />
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Doorstep Delivery Sunday</Text>
            <Text style={styles.stepDesc}>Cleaned, packed, and delivered to your home by Sunday lunch.</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    overflow: 'hidden',
    marginBottom: 20,
  },
  header: {
    backgroundColor: '#ff6b35', // Ocean Blue
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 8,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  body: {
    padding: 16,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepIcon: {
    marginTop: 2,
    marginRight: 12,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 3,
  },
  stepDesc: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1ebd9',
    marginVertical: 12,
    marginLeft: 30,
  },
});
