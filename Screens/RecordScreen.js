import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  FlatList,
  Modal,
} from 'react-native';

const PAYMENT_DETAILS = [
  { id: '1', item: 'Administrative Charge', amount: 200, description: 'Processing fee' },
];

const EXAM_TYPES = ['Medical', 'Resit', 'Update'];

export default function RecordScreen({ navigation, route }) {
  const { userData, selectedSubjects } = route.params;
  const [examType, setExamType] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  
  const getExamFee = () => {
    if (examType === 'Medical') return 500;
    if (examType === 'Resit' || examType === 'Update') return 750;
    return 0;
  };

  const calculateTotal = () => {
    const adminFee = 200;
    return adminFee + selectedSubjects.length * getExamFee();
  };

  const getSelectedSubjectNames = () => {
    const subjectCodes = {
      '1': 'Data Mining and Data Warehousing',
      '2': 'Digital Image Processing',
      '3': 'e-Commerce',
      '4': 'Mobile Application Development',
      '5': 'Cloud Application Development',
      '6': 'Intelligent Systems',
      '7': 'Applied Bio-infomatics',
    };
    return selectedSubjects.map((id) => subjectCodes[id]).join(', ');
  };

  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleConfirm = () => {
    if (!examType) {
      setModalContent({ title: 'Required Field', message: 'Please select the type of exam entry' });
      setModalVisible(true);
      return;
    }

    if (!isValidPhone(phoneNumber)) {
      setModalContent({ title: 'Invalid Phone', message: 'Enter a valid 10-digit phone number' });
      setModalVisible(true);
      return;
    }

    if (!isValidEmail(email)) {
      setModalContent({ title: 'Invalid Email', message: 'Enter a valid email address' });
      setModalVisible(true);
      return;
    }

    setModalContent({
      title: 'Application Submitted',
      message: `Your application is successfully submitted.\n\nReg No: ${userData.regNo}\nExam Type: ${examType}\nSubjects: ${selectedSubjects.length}\nTotal Payment: Rs. ${calculateTotal().toLocaleString()}\n\nPlease settle your fee at the Examination Branch Shroff counter.`,
      onClose: () => navigation.navigate('Login'),
    });
    setModalVisible(true);
  };

  const [modalContent, setModalContent] = useState({ title: '', message: '', onClose: null });

  const renderPaymentItem = ({ item }) => (
    <View style={styles.paymentItem}>
      <View style={styles.paymentInfo}>
        <Text style={styles.paymentItemText}>{item.item}</Text>
        <Text style={styles.paymentDescription}>{item.description}</Text>
      </View>
      <Text style={styles.paymentAmount}>Rs. {item.amount.toLocaleString()}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.studentInfoCard}>
          <Text style={styles.cardTitle}>Student Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Name:</Text>
            <Text style={styles.infoValue}>{userData.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Reg No:</Text>
            <Text style={styles.infoValue}>{userData.regNo}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Selected:</Text>
            <Text style={styles.infoValue}>{selectedSubjects.length} Subject(s)</Text>
          </View>
        </View>

        
        <View style={styles.subjectsCard}>
          <Text style={styles.cardTitle}>Selected Subjects</Text>
          <Text style={styles.subjectsText}>{getSelectedSubjectNames()}</Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Exam Entry Details</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Type of Exam Entry *</Text>
            <View style={styles.examTypeContainer}>
              {EXAM_TYPES.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.examTypeButton,
                    examType === type && styles.examTypeButtonSelected,
                  ]}
                  onPress={() => setExamType(type)}
                >
                  <Text
                    style={[
                      styles.examTypeText,
                      examType === type && styles.examTypeTextSelected,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number"
              placeholderTextColor="#94A3B8"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email address"
              placeholderTextColor="#94A3B8"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        </View>

        
        <View style={styles.paymentSection}>
          <Text style={styles.sectionTitle}>Payment Details</Text>
          <View style={styles.paymentCard}>
            <FlatList
              data={PAYMENT_DETAILS}
              renderItem={renderPaymentItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
            <View style={styles.subjectFeeRow}>
              <Text style={styles.subjectFeeLabel}>
                Subject Fee ({selectedSubjects.length} x Rs. {getExamFee()})
              </Text>
              <Text style={styles.subjectFeeAmount}>
                Rs. {(selectedSubjects.length * getExamFee()).toLocaleString()}
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalAmount}>Rs. {calculateTotal().toLocaleString()}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirm Registration</Text>
          <View style={styles.buttonIcon}>
            <Text style={styles.buttonIconText}>✓</Text>
          </View>
        </TouchableOpacity>
      </View>

     
      <Modal
  visible={modalVisible}
  transparent
  animationType="fade"
  onRequestClose={() => setModalVisible(false)}
>
  <View style={styles.modalBackground}>
    <View style={styles.modalContainer}>
      <Text style={styles.modalTitle}>{modalContent.title}</Text>

     
      <Text style={styles.modalMessage}>
        {modalContent.message
          .split('Please settle your fee')[0]}
      </Text>
      <Text style={[styles.modalMessage, { color: 'red', marginTop: 8 }]}>
        Please settle your fee at the Examination Branch Shroff counter.
      </Text>

      <TouchableOpacity
        style={styles.modalButton}
        onPress={() => {
          setModalVisible(false);
          modalContent.onClose && modalContent.onClose();
        }}
      >
        <Text style={styles.modalButtonText}>OK</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100 },
  studentInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#1E293B', marginBottom: 12, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  infoLabel: { fontSize: 14, color: '#64748B', fontWeight: '500' },
  infoValue: { fontSize: 14, color: '#1E293B', fontWeight: '600' },
  subjectsCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  subjectsText: { fontSize: 14, color: '#4F46E5', fontWeight: '500', lineHeight: 22 },
  formSection: { marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E293B', marginBottom: 16 },
  inputContainer: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 },
  input: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, fontSize: 16, color: '#1E293B', borderWidth: 2, borderColor: '#E2E8F0' },
  examTypeContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  examTypeButton: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, marginHorizontal: 4, alignItems: 'center', borderWidth: 2, borderColor: '#E2E8F0' },
  examTypeButtonSelected: { backgroundColor: '#4F46E5', borderColor: '#4F46E5' },
  examTypeText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
  examTypeTextSelected: { color: '#FFFFFF' },
  paymentSection: { marginBottom: 16 },
  paymentCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  paymentItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  paymentInfo: { flex: 1 },
  paymentItemText: { fontSize: 14, fontWeight: '600', color: '#1E293B' },
  paymentDescription: { fontSize: 12, color: '#94A3B8', marginTop: 2 },
  paymentAmount: { fontSize: 14, fontWeight: '600', color: '#1E293B' },
  subjectFeeRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  subjectFeeLabel: { fontSize: 14, fontWeight: '600', color: '#64748B' },
  subjectFeeAmount: { fontSize: 14, fontWeight: '600', color: '#64748B' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16, marginTop: 4 },
  totalLabel: { fontSize: 18, fontWeight: 'bold', color: '#1E293B' },
  totalAmount: { fontSize: 18, fontWeight: 'bold', color: '#4F46E5' },
  bottomContainer: { paddingHorizontal: 16, paddingVertical: 16 },
  confirmButton: { backgroundColor: '#4F46E5', borderRadius: 12, paddingVertical: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  confirmButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginRight: 8 },
  buttonIcon: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' },
  buttonIconText: { color: '#4F46E5', fontSize: 16, fontWeight: 'bold' },

  
  modalBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContainer: { backgroundColor: '#FFF', borderRadius: 16, padding: 24, width: '85%' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#1E293B' },
  modalMessage: { fontSize: 14, marginBottom: 24, color: '#374151' },
  modalButton: { backgroundColor: '#4F46E5', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  modalButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});
