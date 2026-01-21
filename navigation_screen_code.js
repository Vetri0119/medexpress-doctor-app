import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, Platform } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

const NavigationScreen = ({ activeVisit, doctorLocation, onStartConsultation, onBack }) => {
  
  const openMaps = () => {
    if (!activeVisit?.location) return;

    const { lat, lng } = activeVisit.location;
    const scheme = Platform.select({ 
      ios: 'maps:', 
      android: 'geo:' 
    });
    
    const url = Platform.select({
      ios: `${scheme}${lat},${lng}?q=${lat},${lng}`,
      android: `${scheme}${lat},${lng}?q=${lat},${lng}(Patient Location)`
    });

    Linking.openURL(url);
  };

  const openChat = () => {
    // Implement masked phone number chat or in-app messaging
    alert('Opening chat with patient...');
  };

  const callPatient = () => {
    // Implement masked calling
    alert('Calling patient via masked number...');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Navigation to Patient</Text>
          <Text style={styles.headerSubtitle}>Distance: {activeVisit?.distance}</Text>
        </View>
      </View>

      {/* Map */}
      <View style={styles.mapContainer}>
        {doctorLocation && activeVisit?.location ? (
          <MapView
            provider={PROVIDER_GOOGLE}
            style={styles.map}
            initialRegion={{
              latitude: doctorLocation.latitude,
              longitude: doctorLocation.longitude,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
            showsUserLocation={true}
            showsMyLocationButton={true}
          >
            {/* Patient Location Marker */}
            <Marker
              coordinate={{
                latitude: activeVisit.location.lat,
                longitude: activeVisit.location.lng,
              }}
              title="Patient Location"
              description={activeVisit.patientName}
              pinColor="red"
            />

            {/* Doctor Location Marker */}
            <Marker
              coordinate={{
                latitude: doctorLocation.latitude,
                longitude: doctorLocation.longitude,
              }}
              title="Your Location"
              pinColor="blue"
            />
          </MapView>
        ) : (
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapPlaceholderIcon}>🗺️</Text>
            <Text style={styles.mapPlaceholderText}>Map View</Text>
            <Text style={styles.mapPlaceholderHint}>Fetching location...</Text>
          </View>
        )}
      </View>

      {/* Patient Info Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Patient Details</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Name:</Text>
          <Text style={styles.infoValue}>{activeVisit?.patientName}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Condition:</Text>
          <Text style={styles.infoValue}>{activeVisit?.condition}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Fee:</Text>
          <Text style={styles.infoValueGreen}>{activeVisit?.fees}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.actionButton} onPress={openMaps}>
            <Text style={styles.actionButtonIcon}>🧭</Text>
            <Text style={styles.actionButtonText}>Open Maps</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={openChat}>
            <Text style={styles.actionButtonIcon}>💬</Text>
            <Text style={styles.actionButtonText}>Chat</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.callButton} onPress={callPatient}>
          <Text style={styles.callButtonIcon}>📞</Text>
          <Text style={styles.callButtonText}>Call Patient (Masked)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.startButton} onPress={onStartConsultation}>
          <Text style={styles.startButtonText}>✓ I've Reached - Start Consultation</Text>
        </TouchableOpacity>
      </View>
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
  backButton: {
    marginBottom: 8,
  },
  backText: {
    fontSize: 14,
    color: '#bfdbfe',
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
  mapContainer: {
    height: 300,
    backgroundColor: '#e5e7eb',
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
  },
  mapPlaceholderIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  mapPlaceholderText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '600',
  },
  mapPlaceholderHint: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  infoValueGreen: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  actionsContainer: {
    padding: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  actionButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  callButton: {
    backgroundColor: '#16a34a',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 12,
  },
  callButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  callButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  startButton: {
    backgroundColor: '#7c3aed',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default NavigationScreen;