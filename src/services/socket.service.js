import Cookies from 'js-cookie';
import { io } from 'socket.io-client';

// ----------------------------------------------------------------------

const getSocketBaseUrl = () => {
  if (import.meta.env.VITE_SOCKET_URL) {
    return import.meta.env.VITE_SOCKET_URL;
  }
  const apiUrl = import.meta.env.VITE_API_URL || '';
  // Remove trailing /api or /api/
  const baseUrl = apiUrl.replace(/\/api\/?$/, '');
  return baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');
};

const getAuthToken = () =>
  Cookies.get('access_token') ||
  (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  /**
   * Initializes and connects to the Socket.io server with JWT authentication.
   * @param {string} [explicitToken] Optional token override.
   * @returns {import('socket.io-client').Socket | null} The socket instance.
   */
  connect(explicitToken) {
    const token = explicitToken || getAuthToken();

    if (!token) {
      console.warn('[SocketService] No auth token found. Socket connection skipped.');
      return null;
    }

    // Reuse existing active socket if already connected with this token
    if (this.socket?.connected) {
      return this.socket;
    }

    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }

    const serverUrl = getSocketBaseUrl();

    this.socket = io(serverUrl, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      autoConnect: true,
    });

    this.socket.on('connect', () => {
      // Re-attach all registered listeners upon reconnection
      this.listeners.forEach((callbacks, event) => {
        callbacks.forEach((cb) => {
          this.socket.on(event, cb);
        });
      });
    });

    this.socket.on('connect_error', (error) => {
      console.warn('[SocketService] Connection error:', error.message);
    });

    return this.socket;
  }

  /**
   * Disconnects the socket and cleans up resources.
   */
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  /**
   * Subscribes a listener to a specific socket event.
   * @param {string} event Event name to listen for (e.g. 'new_notification').
   * @param {Function} callback Handler callback function.
   * @returns {Function} Unsubscribe cleanup function.
   */
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(callback);

    if (this.socket) {
      this.socket.on(event, callback);
    }

    return () => this.off(event, callback);
  }

  /**
   * Removes an event listener.
   * @param {string} event Event name.
   * @param {Function} callback Handler callback function to remove.
   */
  off(event, callback) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).delete(callback);
      if (this.listeners.get(event).size === 0) {
        this.listeners.delete(event);
      }
    }

    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  /**
   * Emits an event with optional data.
   * @param {string} event Event name.
   * @param {*} data Payload.
   */
  emit(event, data) {
    if (this.socket && this.socket.connected) {
      this.socket.emit(event, data);
    }
  }

  /**
   * Retrieves the current socket instance.
   * @returns {import('socket.io-client').Socket | null}
   */
  getSocket() {
    return this.socket;
  }

  /**
   * Checks if the socket is currently connected.
   * @returns {boolean}
   */
  isConnected() {
    return Boolean(this.socket?.connected);
  }
}

export const socketService = new SocketService();
export default socketService;
