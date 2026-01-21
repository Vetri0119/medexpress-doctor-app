import io from 'socket.io-client';

// Replace with your actual backend URL
const SOCKET_URL = 'http://YOUR_BACKEND_IP:3000'; // e.g., 'http://192.168.1.100:3000'

class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = {};
  }

  connect() {
    if (this.socket && this.socket.connected) {
      console.log('Socket already connected');
      return;
    }

    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      console.log('Socket connected successfully');
    });

    this.socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason);
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      console.log('Socket disconnected');
    }
  }

  emit(eventName, data) {
    if (this.socket && this.socket.connected) {
      this.socket.emit(eventName, data);
      console.log(`Emitted ${eventName}:`, data);
    } else {
      console.error('Socket not connected. Cannot emit event:', eventName);
    }
  }

  on(eventName, callback) {
    if (this.socket) {
      this.socket.on(eventName, callback);
      this.listeners[eventName] = callback;
      console.log(`Listening to ${eventName}`);
    }
  }

  off(eventName) {
    if (this.socket && this.listeners[eventName]) {
      this.socket.off(eventName, this.listeners[eventName]);
      delete this.listeners[eventName];
      console.log(`Stopped listening to ${eventName}`);
    }
  }

  // Doctor-specific methods
  registerDoctor(doctorData) {
    this.emit('doctor-register', doctorData);
  }

  updateLocation(locationData) {
    this.emit('doctor-location-update', locationData);
  }

  setDutyStatus(statusData) {
    this.emit('duty-status-changed', statusData);
  }

  acceptRequest(requestData) {
    this.emit('request-accepted', requestData);
  }

  rejectRequest(requestData) {
    this.emit('request-rejected', requestData);
  }

  submitReport(reportData) {
    this.emit('visit-completed', reportData);
  }

  sendCriticalAlert(alertData) {
    this.emit('critical-alert', alertData);
  }

  // Real-time location tracking
  startLocationTracking(visitId, doctorId) {
    this.emit('start-tracking', { visitId, doctorId });
  }

  stopLocationTracking(visitId) {
    this.emit('stop-tracking', { visitId });
  }
}

// Create singleton instance
const socketService = new SocketService();

export default socketService;