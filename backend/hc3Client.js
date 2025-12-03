// HC3 REST API Client
// Direct connection to Fibaro HC3 using HTTP Basic Auth

import fetch from 'node-fetch';

class HC3ApiClient {
  constructor(host, username, password) {
    this.baseUrl = `http://${host}/api`;
    this.authHeader = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Authorization': this.authHeader,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HC3 API error (${response.status}): ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('HC3 API request failed:', error.message);
      throw error;
    }
  }

  // System Information
  async getSystemInfo() {
    return this.request('/settings/info');
  }

  // Devices
  async getDevices() {
    return this.request('/devices');
  }

  async getDevice(deviceId) {
    return this.request(`/devices/${deviceId}`);
  }

  async callDeviceAction(deviceId, actionName, args = []) {
    return this.request(`/devices/${deviceId}/action/${actionName}`, {
      method: 'POST',
      body: JSON.stringify({ args }),
    });
  }

  async updateDeviceProperty(deviceId, propertyName, value) {
    return this.request(`/devices/${deviceId}/properties/${propertyName}`, {
      method: 'PUT',
      body: JSON.stringify({ value }),
    });
  }

  // Scenes
  async getScenes() {
    return this.request('/scenes');
  }

  async getScene(sceneId) {
    return this.request(`/scenes/${sceneId}`);
  }

  async startScene(sceneId) {
    return this.request(`/scenes/${sceneId}/execute`, {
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

  async getRoom(roomId) {
    return this.request(`/rooms/${roomId}`);
  }

  // Global Variables
  async getGlobalVariables() {
    return this.request('/globalVariables');
  }

  async getGlobalVariable(name) {
    return this.request(`/globalVariables/${name}`);
  }

  async setGlobalVariable(name, value) {
    return this.request(`/globalVariables/${name}`, {
      method: 'PUT',
      body: JSON.stringify({ value }),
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

  // Refresh States - Get all device states efficiently
  async refreshStates(timestamp = 0) {
    return this.request(`/refreshStates?last=${timestamp}`);
  }

  // Panels
  async getPanels() {
    return this.request('/panels/location');
  }

  // Energy
  async getEnergyStats(deviceId) {
    return this.request(`/panels/energy/${deviceId}`);
  }

  // Climate Zones
  async getClimateZones() {
    return this.request('/panels/climate');
  }

  // Notifications
  async getNotifications() {
    return this.request('/notificationCenter');
  }

  async markNotificationRead(id) {
    return this.request(`/notificationCenter/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ isRead: true }),
    });
  }
}

export default HC3ApiClient;
