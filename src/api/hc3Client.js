// HC3 API Client - Communicates with the MCP server backend
// In a production setup, you would create a backend API that uses the MCP tools
// For now, this simulates the connection structure

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class HC3Client {
  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // System Information
  async getSystemInfo() {
    return this.request('/system/info');
  }

  async getSystemContext() {
    return this.request('/system/context');
  }

  // Devices
  async getDevices() {
    return this.request('/devices');
  }

  async getDevice(deviceId) {
    return this.request(`/devices/${deviceId}`);
  }

  async callDeviceAction(deviceId, action, args = []) {
    return this.request(`/devices/${deviceId}/action`, {
      method: 'POST',
      body: JSON.stringify({ action, args }),
    });
  }

  async updateDeviceProperty(deviceId, property, value) {
    return this.request(`/devices/${deviceId}/property`, {
      method: 'PUT',
      body: JSON.stringify({ property, value }),
    });
  }

  // Scenes
  async getScenes() {
    return this.request('/scenes');
  }

  async startScene(sceneId) {
    return this.request(`/scenes/${sceneId}/start`, {
      method: 'POST',
    });
  }

  async stopScene(sceneId) {
    return this.request(`/scenes/${sceneId}/stop`, {
      method: 'POST',
    });
  }

  // Rooms
  async getRooms() {
    return this.request('/rooms');
  }

  // Variables
  async getGlobalVariables() {
    return this.request('/variables');
  }

  async setGlobalVariable(name, value) {
    return this.request('/variables', {
      method: 'PUT',
      body: JSON.stringify({ name, value }),
    });
  }

  // Weather
  async getWeather() {
    return this.request('/weather');
  }

  // Users
  async getUsers() {
    return this.request('/users');
  }

  // Automation Suggestions
  async getAutomationSuggestions(context = 'all') {
    return this.request(`/automation/suggestions?context=${context}`);
  }

  // Home Status
  async setHomeStatus(status) {
    return this.request('/home/status', {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }
}

export const hc3Client = new HC3Client();
export default hc3Client;
