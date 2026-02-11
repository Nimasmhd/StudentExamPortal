import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';

const SUBJECTS = [
  { id: '1', code: 'TICT4213', name: 'Data Mining and Data Warehousing', credit: 3},
  { id: '2', code: 'TICT4223', name: 'Digital Image Processing', credit: 3 },
  { id: '3', code: 'TICT4233', name: 'e-Commerce', credit: 3 },
  { id: '4', code: 'TICT4242', name: 'Mobile Application Development', credit: 2},
  { id: '5', code: 'TICT4262', name: 'Cloud Application Development', credit: 2 },
  { id: '6', code: 'TICT4253', name: 'Intelligent Systems', credit: 3 },
  { id: '7', code: 'TICT4272', name: 'Applied Bio-infomatics', credit: 2 },
];

export default function HomeScreen({ navigation, route }) {
  const { userData } = route.params;
  const [selectedSubjects, setSelectedSubjects] = useState([]);

  const toggleSubject = (subjectId) => {
    setSelectedSubjects((prev) => {
      if (prev.includes(subjectId)) {
        return prev.filter((id) => id !== subjectId);
      } else {
        return [...prev, subjectId];
      }
    });
  };

  const handleProceed = () => {
    if (selectedSubjects.length === 0) {
      Alert.alert('No Selection', 'Please select at least one subject to proceed');
      return;
    }

    navigation.navigate('Record', {
      userData: userData,
      selectedSubjects: selectedSubjects,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerSection}>
          <Text style={styles.greeting}>Welcome,</Text>
          <Text style={styles.studentName}>{userData.name}</Text>
          <View style={styles.regBadge}>
            <Text style={styles.regText}>Reg No: {userData.regNo}</Text>
          </View>
        </View>

        <View style={styles.instructionSection}>
          <Text style={styles.instructionTitle}>Select Your Subjects</Text>
          <Text style={styles.instructionText}>
            Choose the subjects you want to register for the examination
          </Text>
        </View>

        <View style={styles.subjectsContainer}>
          {SUBJECTS.map((subject) => {
            const isSelected = selectedSubjects.includes(subject.id);
            return (
              <TouchableOpacity
                key={subject.id}
                style={[
                  styles.subjectCard,
                  isSelected && styles.subjectCardSelected,
                ]}
                onPress={() => toggleSubject(subject.id)}
                activeOpacity={0.7}
              >
                <View style={styles.subjectHeader}>
                  <Text style={styles.subjectIcon}>{subject.icon}</Text>
                  <View style={styles.checkbox}>
                    {isSelected && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                </View>
                <Text style={styles.subjectCode}>{subject.code}</Text>
                <Text
                  style={[
                    styles.subjectName,
                    isSelected && styles.subjectNameSelected,
                  ]}
                  numberOfLines={2}
                >
                  {subject.name}
                </Text>
                <View style={styles.creditBadge}>
                  <Text style={styles.creditText}>{subject.credit} Credits</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {selectedSubjects.length > 0 && (
          <View style={styles.selectionInfo}>
            <Text style={styles.selectionText}>
              {selectedSubjects.length} subject{selectedSubjects.length > 1 ? 's' : ''} selected
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[
            styles.proceedButton,
            selectedSubjects.length === 0 && styles.proceedButtonDisabled,
          ]}
          onPress={handleProceed}
          disabled={selectedSubjects.length === 0}
        >
          <Text style={styles.proceedButtonText}>Proceed to Registration</Text>
          <Text style={styles.proceedArrow}>→</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
  },
  headerSection: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '500',
  },
  studentName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 4,
  },
  regBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#4F46E5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },
  regText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  instructionSection: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4F46E5',
  },
  instructionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  instructionText: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
  },
  subjectsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  subjectCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  subjectCardSelected: {
    borderColor: '#4F46E5',
    backgroundColor: '#F5F3FF',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subjectIcon: {
    fontSize: 28,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkmark: {
    color: '#4F46E5',
    fontSize: 14,
    fontWeight: 'bold',
  },
  subjectCode: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4F46E5',
    marginBottom: 4,
  },
  subjectName: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
    marginBottom: 12,
    lineHeight: 20,
  },
  subjectNameSelected: {
    color: '#4F46E5',
  },
  creditBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  creditText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  selectionInfo: {
    backgroundColor: '#4F46E5',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  selectionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  proceedButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  proceedButtonDisabled: {
    backgroundColor: '#CBD5E1',
    shadowOpacity: 0,
  },
  proceedButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  proceedArrow: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  }
});
