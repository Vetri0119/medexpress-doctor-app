import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';

const TriageScreen = ({ activeVisit, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    diagnosis: '',
    vitals: {
      temperature: '',
      bp: '',
      pulse: '',
      spo2: ''
    },
    prescription: '',
    isCritical: false,
    referralNeeded: false,
    referralReason: ''
  });

  const handleSubmit = () => {
    // Validation
    if (!formData.diagnosis.trim()) {
      Alert.alert('Error', 'Please enter diagnosis');
      return;
    }

    if (formData.isCritical && formData.referralNeeded && !formData.referralReason) {
      Alert.alert('Error', 'Please select referral reason');
      return;
    }

    // Create report object
    const reportData = {
      ...formData,
      visitId: activeVisit.id,
      patientId: activeVisit.patientId,
      timestamp: new Date().toISOString()
    };

    // Show confirmation
    if (formData.referralNeeded) {
      Alert.alert(
        'Critical Alert',
        '🚨 This will send a RED ALERT to Admin Dashboard for immediate hospital arrangement. Continue?',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Confirm', 
            onPress: () => onSubmit(reportData),
            style: 'destructive'
          }
        ]
      );
    } else {
      onSubmit(reportData);
    }
  };

  const updateVital = (field, value) => {
    setFormData(prev => ({
      ...prev,
      vitals: { ...prev.vitals, [field]: value }
    }));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Medical Report & Triage</Text>
        <Text style={styles.headerSubtitle}>Patient: {activeVisit?.patientName}</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Vitals Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vital Signs</Text>
          <View style={styles.vitalsGrid}>
            <TextInput
              style={styles.input}
              placeholder="Temperature (°F)"
              keyboardType="decimal-pad"
              value={formData.vitals.temperature}
              onChangeText={(value) => updateVital('temperature', value)}
            />
            <TextInput
              style={styles.input}
              placeholder="BP (mmHg)"
              value={formData.vitals.bp}
              onChangeText={(value) => updateVital('bp', value)}
            />
            <TextInput
              style={styles.input}
              placeholder="Pulse (bpm)"
              keyboardType="number-pad"
              value={formData.vitals.pulse}
              onChangeText={(value) => updateVital('pulse', value)}
            />
            <TextInput
              style={styles.input}
              placeholder="SpO2 (%)"
              keyboardType="number-pad"
              value={formData.vitals.spo2}
              onChangeText={(value) => updateVital('spo2', value)}
            />
          </View>
        </View>

        {/* Diagnosis */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Diagnosis *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter diagnosis..."
            multiline
            numberOfLines={3}
            value={formData.diagnosis}
            onChangeText={(value) => setFormData({ ...formData, diagnosis: value })}
          />
        </View>

        {/* Prescription */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Prescription</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Medications and instructions..."
            multiline
            numberOfLines={4}
            value={formData.prescription}
            onChangeText={(value) => setFormData({ ...formData, prescription: value })}
          />
        </View>

        {/* Critical Assessment (IEEE CAM) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚨 Critical Assessment (IEEE CAM)</Text>
          
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setFormData({ ...formData, isCritical: !formData.isCritical })}
          >
            <View style={[styles.checkbox, formData.isCritical && styles.checkboxChecked]}>
              {formData.isCritical && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxLabel}>Patient shows critical signs</Text>
          </TouchableOpacity>

          {formData.isCritical && (
            <View style={styles.criticalSection}>
              <TouchableOpacity
                style={styles.checkboxRow}
                onPress={() => setFormData({ ...formData, referralNeeded: !formData.referralNeeded })}
              >
                <View style={[styles.checkbox, formData.referralNeeded && styles.checkboxCheckedRed]}>
                  {formData.referralNeeded && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.checkboxLabelRed}>Requires Hospital Referral</Text>
              </TouchableOpacity>

              {formData.referralNeeded && (
                <View style={styles.referralBox}>
                  <Text style={styles.referralLabel}>Referral Reason: *</Text>
                  
                  <View style={styles.pickerContainer}>
                    <TouchableOpacity
                      style={[styles.pickerButton, formData.referralReason === 'cardiac' && styles.pickerSelected]}
                      onPress={() => setFormData({ ...formData, referralReason: 'cardiac' })}
                    >
                      <Text style={styles.pickerText}>Cardiac Emergency</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[styles.pickerButton, formData.referralReason === 'respiratory' && styles.pickerSelected]}
                      onPress={() => setFormData({ ...formData, referralReason: 'respiratory' })}
                    >
                      <Text style={styles.pickerText}>Respiratory Distress</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[styles.pickerButton, formData.referralReason === 'neurological' && styles.pickerSelected]}
                      onPress={() => setFormData({ ...formData, referralReason: 'neurological' })}
                    >
                      <Text style={styles.pickerText}>Neurological Issue</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[styles.pickerButton, formData.referralReason === 'trauma' && styles.pickerSelected]}
                      onPress={() => setFormData({ ...formData, referralReason: 'trauma' })}
                    >
                      <Text style={styles.pickerText}>Severe Trauma</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[styles.pickerButton, formData.referralReason === 'other' && styles.pickerSelected]}
                      onPress={() => setFormData({ ...formData, referralReason: 'other' })}
                    >
                      <Text style={styles.pickerText}>Other Critical Condition</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.alertBox}>
                    <Text style={styles.alertText}>
                      ⚠️ This will trigger a RED ALERT on Admin Dashboard
                    </Text>
                  </View>
                </View>
              )}
            </View>
          )}
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>✓ Submit Report & Complete Visit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#2563eb',
    padding: 16,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#bfdbfe',
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: 'white',
    flex: 1,
    minWidth: '47%',
  },
  textArea: {
    minWidth: '100%',
    textAlignVertical: 'top',
    minHeight: 80,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 4,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  checkboxCheckedRed: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  checkmark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  checkboxLabelRed: {
    fontSize: 14,
    fontWeight: '600',
    color: '#dc2626',
  },
  criticalSection: {
    marginTop: 12,
  },
  referralBox: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 8,
    padding: 16,
    marginTop: 12,
  },
  referralLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#991b1b',
    marginBottom: 12,
  },
  pickerContainer: {
    gap: 8,
  },
  pickerButton: {
    borderWidth: 1,
    borderColor: '#fca5a5',
    borderRadius: 8,
    padding: 12,
    backgroundColor: 'white',
  },
  pickerSelected: {
    backgroundColor: '#dc2626',
    borderColor: '#dc2626',
  },
  pickerText: {
    fontSize: 14,
    color: '#374151',
  },
  alertBox: {
    backgroundColor: '#fee2e2',
    borderRadius: 6,
    padding: 12,
    marginTop: 12,
  },
  alertText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#991b1b',
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#16a34a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  cancelButton: {
    backgroundColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
});

export default TriageScreen;