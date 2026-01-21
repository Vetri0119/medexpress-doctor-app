import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

const HomeScreen = ({ doctorProfile, isOnline, onToggleDuty, onNavigate }) => {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerName}>{doctorProfile.name}</Text>
            <Text style={styles.headerSpecialization}>{doctorProfile.specialization}</Text>
          </View>
          <View style={styles.headerRight}>
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingText}>{doctorProfile.rating}</Text>
              <Text style={styles.ratingStar}>★</Text>
            </View>
            <Text style={styles.visitsText}>{doctorProfile.completedVisits} visits</Text>
          </View>
        </View>

        {/* Duty Toggle */}
        <View style={styles.dutyContainer}>
          <View style={styles.dutyLeft}>
            <Text style={styles.dutyIcon}>⚡</Text>
            <Text style={styles.dutyLabel}>Duty Status</Text>
          </View>
          <TouchableOpacity
            style={[styles.dutyButton, isOnline ? styles.dutyOnline : styles.dutyOffline]}
            onPress={onToggleDuty}
          >
            <Text style={[styles.dutyButtonText, isOnline && styles.dutyButtonTextOnline]}>
              {isOnline ? 'ONLINE' : 'OFFLINE'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {!isOnline && (
          <View style={styles.alertBox}>
            <Text style={styles.alertIcon}>⚠️</Text>
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>You're Offline</Text>
              <Text style={styles.alertText}>Turn on duty status to receive patient requests</Text>
            </View>
          </View>
        )}

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Today's Visits</Text>
            <Text style={styles.statValueBlue}>{doctorProfile.todayVisits}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Today's Earnings</Text>
            <Text style={styles.statValueGreen}>₹{doctorProfile.todayEarnings}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onNavigate('history')}
          >
            <View style={styles.actionButtonContent}>
              <Text style={styles.actionIcon}>🕒</Text>
              <Text style={styles.actionText}>Visit History</Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onNavigate('profile')}
          >
            <View style={styles.actionButtonContent}>
              <Text style={styles.actionIcon}>👤</Text>
              <Text style={styles.actionText}>My Profile</Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => Alert.alert('Earnings', 'View detailed earnings breakdown')}
          >
            <View style={styles.actionButtonContent}>
              <Text style={styles.actionIcon}>💰</Text>
              <Text style={styles.actionText}>Earnings</Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => Alert.alert('Support', 'Contact support team')}
          >
            <View style={styles.actionButtonContent}>
              <Text style={styles.actionIcon}>📞</Text>
              <Text style={styles.actionText}>Support</Text>
            </View>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSpecialization: {
    fontSize: 14,
    color: '#bfdbfe',
    marginTop: 4,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  ratingStar: {
    fontSize: 20,
    color: '#fbbf24',
    marginLeft: 4,
  },
  visitsText: {
    fontSize: 12,
    color: '#bfdbfe',
  },
  dutyContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dutyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dutyIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  dutyLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  dutyButton: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 24,
  },
  dutyOnline: {
    backgroundColor: '#16a34a',
  },
  dutyOffline: {
    backgroundColor: '#d1d5db',
  },
  dutyButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#374151',
  },
  dutyButtonTextOnline: {
    color: 'white',
  },
  content: {
    padding: 16,
  },
  alertBox: {
    backgroundColor: '#fff7ed',
    borderWidth: 1,
    borderColor: '#fed7aa',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 16,
  },
  alertIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9a3412',
    marginBottom: 4,
  },
  alertText: {
    fontSize: 12,
    color: '#9a3412',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  statValueBlue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statValueGreen: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  actionsContainer: {
    gap: 12,
  },
  actionButton: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  actionArrow: {
    fontSize: 20,
    color: '#9ca3af',
  },
});

export default HomeScreen;