import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, TextInput, Alert, Modal } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import socketService from './src/services/socketService';
import VerificationScreen from './src/screens/VerificationScreen';
import HomeScreen from './src/screens/HomeScreen';
import NavigationScreen from './src/screens/NavigationScreen';
import TriageScreen from './src/screens/TriageScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import ProfileScreen from './src/screens/ProfileScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isOnline, setIsOnline] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState('approved'); // 'pending', 'approved', 'rejected'
  const [currentRequest, setCurrentRequest] = useState(null);
  const [activeVisit, setActiveVisit] = useState(null);
  const [location, setLocation] = useState(null);
  const [doctorProfile, setDoctorProfile] = useState({
    id: 'DOC-12345',
    name: 'Dr. Rajesh Kumar',
    license: 'MBBS-TN-12345',
    specialization: 'General Physician',
    rating: 4.8,
    completedVisits: 127,
    todayVisits: 5,
    todayEarnings: 2500
  });

  useEffect(() => {
    // Request location permissions
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required for this app');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location.coords);
    })();

    // Load saved data
    loadDoctorData();

    // Setup socket connection
    socketService.connect();
    
    socketService.on('new-patient-request', (request) => {
      setCurrentRequest(request);
    });

    return () => {
      socketService.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isOnline && location) {
      // Update doctor's location on server
      socketService.updateLocation({
        doctorId: doctorProfile.id,
        latitude: location.latitude,
        longitude: location.longitude
      });
    }
  }, [isOnline, location]);

  const loadDoctorData = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem('doctorProfile');
      if (savedProfile) {
        setDoctorProfile(JSON.parse(savedProfile));
      }
      
      const verificationState = await AsyncStorage.getItem('verificationStatus');
      if (verificationState) {
        setVerificationStatus(verificationState);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleToggleDuty = () => {
    const newStatus = !isOnline;
    setIsOnline(newStatus);
    
    socketService.emit('duty-status-changed', {
      doctorId: doctorProfile.id,
      isOnline: newStatus
    });
  };

  const handleAcceptRequest = (request) => {
    setActiveVisit(request);
    setCurrentRequest(null);
    setCurrentScreen('navigation');
    
    socketService.emit('request-accepted', {
      requestId: request.id,
      doctorId: doctorProfile.id
    });
  };

  const handleRejectRequest = (request) => {
    setCurrentRequest(null);
    
    socketService.emit('request-rejected', {
      requestId: request.id,
      doctorId: doctorProfile.id
    });
  };

  const handleCompleteVisit = (reportData) => {
    // Send report to server
    socketService.emit('visit-completed', {
      visitId: activeVisit.id,
      doctorId: doctorProfile.id,
      reportData: reportData
    });

    // If critical, send alert
    if (reportData.referralNeeded) {
      socketService.emit('critical-alert', {
        visitId: activeVisit.id,
        patientId: activeVisit.patientId,
        reason: reportData.referralReason,
        doctorId: doctorProfile.id
      });
    }

    // Update stats
    setDoctorProfile(prev => ({
      ...prev,
      todayVisits: prev.todayVisits + 1,
      todayEarnings: prev.todayEarnings + parseInt(activeVisit.fees.replace('₹', ''))
    }));

    setActiveVisit(null);
    setCurrentScreen('home');
    Alert.alert('Success', 'Visit completed and report submitted!');
  };

  // Screen rendering logic
  if (verificationStatus === 'pending' || verificationStatus === 'rejected') {
    return (
      <VerificationScreen 
        status={verificationStatus}
        onSubmit={(data) => {
          setVerificationStatus('pending');
          // Submit to backend
        }}
      />
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            doctorProfile={doctorProfile}
            isOnline={isOnline}
            onToggleDuty={handleToggleDuty}
            onNavigate={setCurrentScreen}
          />
        );
      case 'navigation':
        return (
          <NavigationScreen
            activeVisit={activeVisit}
            doctorLocation={location}
            onStartConsultation={() => setCurrentScreen('triage')}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'triage':
        return (
          <TriageScreen
            activeVisit={activeVisit}
            onSubmit={handleCompleteVisit}
            onCancel={() => setCurrentScreen('navigation')}
          />
        );
      case 'history':
        return (
          <HistoryScreen
            doctorId={doctorProfile.id}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            profile={doctorProfile}
            onUpdate={(updatedProfile) => {
              setDoctorProfile(updatedProfile);
              AsyncStorage.setItem('doctorProfile', JSON.stringify(updatedProfile));
            }}
            onBack={() => setCurrentScreen('home')}
          />
        );
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      {renderScreen()}
      
      {/* Request Popup Modal */}
      {currentRequest && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={!!currentRequest}
          onRequestClose={() => handleRejectRequest(currentRequest)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>🚨 New Patient Request</Text>
                <Text style={styles.modalSubtitle}>Respond within 30 seconds</Text>
              </View>
              
              <View style={styles.modalBody}>
                <View style={styles.infoRow}>
                  <View>
                    <Text style={styles.label}>Patient Name</Text>
                    <Text style={styles.value}>{currentRequest.patientName}</Text>
                  </View>
                  <View style={styles.textRight}>
                    <Text style={styles.label}>Distance</Text>
                    <Text style={styles.valueBlue}>{currentRequest.distance}</Text>
                  </View>
                </View>
                
                <View style={styles.infoBox}>
                  <Text style={styles.label}>Condition</Text>
                  <Text style={styles.value}>{currentRequest.condition}</Text>
                </View>
                
                <View style={styles.feesBox}>
                  <Text style={styles.label}>Consultation Fee</Text>
                  <Text style={styles.feesValue}>{currentRequest.fees}</Text>
                </View>
                
                <View style={styles.buttonRow}>
                  <TouchableOpacity 
                    style={styles.rejectButton}
                    onPress={() => handleRejectRequest(currentRequest)}
                  >
                    <Text style={styles.rejectButtonText}>Reject</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.acceptButton}
                    onPress={() => handleAcceptRequest(currentRequest)}
                  >
                    <Text style={styles.acceptButtonText}>Accept</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalHeader: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#bfdbfe',
    marginTop: 4,
  },
  modalBody: {
    padding: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  textRight: {
    alignItems: 'flex-end',
  },
  label: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  valueBlue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  infoBox: {
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  feesBox: {
    backgroundColor: '#f0fdf4',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  feesValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  rejectButton: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  rejectButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  acceptButton: {
    flex: 1,
    backgroundColor: '#16a34a',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  acceptButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});