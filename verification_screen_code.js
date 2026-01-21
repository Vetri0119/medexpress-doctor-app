import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert, ScrollView } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

const VerificationScreen = ({ status, onSubmit }) => {
  const [formData, setFormData] = useState({
    licenseNumber: '',
    specialization: '',
    document: null
  });

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        copyToCacheDirectory: true,
      });

      if (result.type === 'success') {
        setFormData({ ...formData, document: result });
        Alert.alert('Success', 'Document uploaded successfully');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
      console.error(error);
    }
  };

  const handleSubmit = () => {
    if (!formData.licenseNumber.trim()) {
      Alert.alert('Error', 'Please enter your license number');
      return;
    }

    if (!formData.specialization.trim()) {
      Alert.alert('Error', 'Please enter your specialization');
      return;
    }

    if (!formData.document) {
      Alert.alert('Error', 'Please upload your MBBS certificate');
      return;
    }

    // Submit to backend
    onSubmit(formData);
    Alert.alert('Submitted', 'Your application is under review. You will be notified within 24-48 hours.');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>📄</Text>
        </View>

        <Text style={styles.title}>License Verification</Text>
        <Text style={styles.subtitle}>Upload your MBBS certificate to get started</Text>

        {/* Document Upload */}
        <TouchableOpacity style={styles.uploadBox} onPress={pickDocument}>
          <Text style={styles.uploadIcon}>📷</Text>
          <Text style={styles.uploadText}>
            {formData.document ? formData.document.name : 'Click to upload MBBS ID'}
          </Text>
          <Text style={styles.uploadHint}>PDF, JPG, or PNG (Max 5MB)</Text>
        </TouchableOpacity>

        {/* License Number */}
        <TextInput
          style={styles.input}
          placeholder="License Number (e.g., MBBS-TN-12345)"
          value={formData.licenseNumber}
          onChangeText={(text) => setFormData({ ...formData, licenseNumber: text })}
          autoCapitalize="characters"
        />

        {/* Specialization */}
        <TextInput
          style={styles.input}
          placeholder="Specialization (e.g., General Physician)"
          value={formData.specialization}
          onChangeText={(text) => setFormData({ ...formData, specialization: text })}
        />

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit for Verification</Text>
        </TouchableOpacity>

        {/* Status Message */}
        {status === 'pending' && (
          <View style={styles.statusBox}>
            <Text style={styles.statusIcon}>⏳</Text>
            <View style={styles.statusContent}>
              <Text style={styles.statusTitle}>Verification Pending</Text>
              <Text style={styles.statusText}>
                Your account will be activated within 24-48 hours
              </Text>
            </View>
          </View>
        )}

        {status === 'rejected' && (
          <View style={[styles.statusBox, styles.statusBoxRejected]}>
            <Text style={styles.statusIcon}>❌</Text>
            <View style={styles.statusContent}>
              <Text style={[styles.statusTitle, styles.statusTitleRejected]}>
                Verification Rejected
              </Text>
              <Text style={[styles.statusText, styles.statusTextRejected]}>
                Please contact support for more information
              </Text>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: 20,
    paddingTop: 60,
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#dbeafe',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 32,
  },
  uploadBox: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'white',
  },
  uploadIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  uploadText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  uploadHint: {
    fontSize: 12,
    color: '#9ca3af',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: 'white',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  statusBox: {
    backgroundColor: '#fffbeb',
    borderWidth: 1,
    borderColor: '#fde68a',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
  },
  statusBoxRejected: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  statusIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  statusContent: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400e',
    marginBottom: 4,
  },
  statusTitleRejected: {
    color: '#991b1b',
  },
  statusText: {
    fontSize: 12,
    color: '#92400e',
  },
  statusTextRejected: {
    color: '#991b1b',
  },
});

export default VerificationScreen;