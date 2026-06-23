import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking, Dimensions } from 'react-native';
import { MessageSquare, Phone, Mail, ChevronDown, ChevronUp, Clock, HelpCircle } from 'lucide-react-native';
import { ORDER_CYCLE_INFO } from '../data/locations';

const FAQS = [
  {
    question: 'How fresh is the fish?',
    answer: 'Extremely fresh! We do not freeze our fish or store it in warehouse cold storages. Every Sunday morning at 5:30 AM, our team visits the Kerala harbours, hand-picks the morning catch, cleans and cuts it to your preference, and delivers it to you by Sunday lunchtime.'
  },
  {
    question: 'Where do you source the fish from?',
    answer: 'We source our seafood directly from major harbours in Kerala (like Cochin, Neendakara, Kayamkulam), ensuring boat-to-home transparency. We deal only with local fishermen who practice sustainable line-fishing.'
  },
  {
    question: 'Do you charge for cleaning and cutting?',
    answer: 'No! Professional descaling, cleaning, and precision cutting (whole, steaks, or peeled) is completely free of charge. Your fish is cleaned with clean running water, packed in food-grade eco-friendly trays, and delivered ready to cook.'
  },
  {
    question: 'What are your delivery locations & fees?',
    answer: 'We deliver to Kanjirappally, Chotty, Ponkunnam, and Mundakayam towns and surrounding areas in Kottayam District. Delivery is 100% FREE for all orders above the minimum order of ₹250.'
  },
  {
    question: 'How do I pay for my order?',
    answer: 'We support Cash on Delivery (COD) and UPI Payments (Google Pay, PhonePe, Paytm, or net banking) at the time of delivery. Our delivery agents carry a QR code scanner for easy mobile payments.'
  },
  {
    question: 'Can I change or cancel my order?',
    answer: 'Yes. Since we purchase fish specifically for you Sunday morning, you can add items, change cleaning options, or cancel your order anytime before Saturday 8:00 PM by chatting with us on WhatsApp.'
  }
];

export const SupportScreen: React.FC = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent("Hi! I have a question about Fisherman Basket deliveries.");
    Linking.openURL(`https://wa.me/${ORDER_CYCLE_INFO.contactNumber.replace('+', '')}?text=${text}`);
  };

  const handlePhoneCall = () => {
    Linking.openURL(`tel:${ORDER_CYCLE_INFO.contactNumber}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${ORDER_CYCLE_INFO.emailAddress}`);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Title */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Contact & Support</Text>
        <Text style={styles.headerSub}>Have questions or need help? We are here for you.</Text>
      </View>

      <View style={styles.body}>
        {/* Contact Cards */}
        <View style={styles.contactRow}>
          <TouchableOpacity 
            style={[styles.contactCard, styles.waCard]} 
            onPress={handleWhatsAppChat}
            activeOpacity={0.8}
          >
            <View style={[styles.iconBox, styles.waIconBox]}>
              <MessageSquare size={20} color="#ffffff" />
            </View>
            <Text style={styles.contactLabel}>WhatsApp Chat</Text>
            <Text style={styles.contactValue}>+91 90486 67052</Text>
            <Text style={styles.contactAction}>Tap to message</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.contactCard, styles.callCard]} 
            onPress={handlePhoneCall}
            activeOpacity={0.8}
          >
            <View style={[styles.iconBox, styles.callIconBox]}>
              <Phone size={20} color="#ffffff" />
            </View>
            <Text style={styles.contactLabel}>Direct Call</Text>
            <Text style={styles.contactValue}>+91 90486 67052</Text>
            <Text style={styles.contactAction}>Tap to dial</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.emailRow} 
          onPress={handleEmail}
          activeOpacity={0.8}
        >
          <Mail size={18} color="#ff6b35" />
          <Text style={styles.emailText}>Email Us: {ORDER_CYCLE_INFO.emailAddress}</Text>
        </TouchableOpacity>

        {/* Business Hours */}
        <View style={styles.hoursCard}>
          <View style={styles.hoursTitleRow}>
            <Clock size={18} color="#ff6b35" />
            <Text style={styles.hoursTitle}>Business Hours</Text>
          </View>
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Monday - Saturday</Text>
            <Text style={styles.hoursTime}>9:00 AM - 8:00 PM</Text>
          </View>
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>Sunday (Delivery Day)</Text>
            <Text style={styles.hoursTime}>7:00 AM - 3:00 PM</Text>
          </View>
        </View>

        {/* FAQs */}
        <View style={styles.faqHeader}>
          <HelpCircle size={20} color="#0f172a" />
          <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
        </View>

        <View style={styles.faqContainer}>
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <View key={idx} style={styles.faqCard}>
                <TouchableOpacity
                  onPress={() => toggleFaq(idx)}
                  style={styles.faqQuestionRow}
                  activeOpacity={0.7}
                >
                  <Text style={styles.faqQuestion}>{faq.question}</Text>
                  {isOpen ? <ChevronUp size={18} color="#ff6b35" /> : <ChevronDown size={18} color="#ff6b35" />}
                </TouchableOpacity>

                {isOpen && (
                  <View style={styles.faqAnswerContainer}>
                    <Text style={styles.faqAnswer}>{faq.answer}</Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfbf7',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#f1ebd9',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  headerSub: {
    fontSize: 13,
    color: '#666666',
  },
  body: {
    padding: 20,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  contactCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    padding: 16,
    width: '48%',
    alignItems: 'center',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },
  waCard: {},
  callCard: {},
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  waIconBox: {
    backgroundColor: '#25D366', // WhatsApp color
  },
  callIconBox: {
    backgroundColor: '#ff6b35', // Primary color
  },
  contactLabel: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '600',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  contactAction: {
    fontSize: 11,
    color: '#ff6b35',
    fontWeight: '700',
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    paddingVertical: 12,
    marginBottom: 20,
  },
  emailText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ff6b35',
    marginLeft: 8,
  },
  hoursCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    padding: 16,
    marginBottom: 24,
  },
  hoursTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  hoursTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
    marginLeft: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  hoursDay: {
    fontSize: 13,
    color: '#666666',
  },
  hoursTime: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  faqTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    marginLeft: 8,
  },
  faqContainer: {
    marginBottom: 20,
  },
  faqCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f1ebd9',
    marginBottom: 10,
    overflow: 'hidden',
  },
  faqQuestionRow: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    flex: 0.95,
  },
  faqAnswerContainer: {
    backgroundColor: '#f9fafb',
    borderTopWidth: 1,
    borderColor: '#f0f0f0',
    padding: 16,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 18,
  },
});
