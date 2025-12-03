// Device type utilities for HC3
// Configuration-driven device rendering based on devicetypes.json

let deviceTypesConfig = null;

// Load device types configuration
export const loadDeviceTypesConfig = async () => {
  if (deviceTypesConfig) {
    return deviceTypesConfig;
  }
  
  try {
    const response = await fetch('/devicetypes.json');
    deviceTypesConfig = await response.json();
    return deviceTypesConfig;
  } catch (error) {
    console.error('Failed to load device types configuration:', error);
    // Return minimal fallback
    return {};
  }
};

export const DEVICE_TYPES = {
  BINARY_SWITCH: 'com.fibaro.binarySwitch',
  MULTILEVEL_SWITCH: 'com.fibaro.multilevelSwitch',
  BINARY_SENSOR: 'com.fibaro.binarySensor',
  MULTILEVEL_SENSOR: 'com.fibaro.multilevelSensor',
  DOOR_SENSOR: 'com.fibaro.doorSensor',
  MOTION_SENSOR: 'com.fibaro.motionSensor',
  TEMPERATURE_SENSOR: 'com.fibaro.temperatureSensor',
  HUMIDITY_SENSOR: 'com.fibaro.humiditySensor',
  LIGHT_SENSOR: 'com.fibaro.lightSensor',
  THERMOSTAT: 'com.fibaro.thermostat',
  HVAC: 'com.fibaro.hvacSystem',
  ROLLER_SHUTTER: 'com.fibaro.rollerShutter',
  DOOR_LOCK: 'com.fibaro.doorLock',
  ALARM: 'com.fibaro.securitySensor',
  RGB_CONTROLLER: 'com.fibaro.colorController',
  SCENE_CONTROLLER: 'com.fibaro.remoteSceneController',
  ENERGY_METER: 'com.fibaro.energyMeter',
};

// Get icon and color for device type
export const getDeviceIcon = (device) => {
  const type = device.type || device.baseType || '';
  
  if (type.includes('binarySwitch') || type.includes('switch')) {
    return { icon: 'Lightbulb', color: 'text-yellow-400' };
  }
  if (type.includes('multilevelSwitch') || type.includes('dimmer')) {
    return { icon: 'SunDim', color: 'text-yellow-400' };
  }
  if (type.includes('rollerShutter') || type.includes('blind')) {
    return { icon: 'Blinds', color: 'text-blue-400' };
  }
  if (type.includes('doorSensor') || type.includes('windowSensor')) {
    return { icon: 'DoorOpen', color: 'text-blue-400' };
  }
  if (type.includes('motionSensor')) {
    return { icon: 'Activity', color: 'text-green-400' };
  }
  if (type.includes('temperatureSensor') || type.includes('thermostat')) {
    return { icon: 'Thermometer', color: 'text-orange-400' };
  }
  if (type.includes('humiditySensor')) {
    return { icon: 'Droplets', color: 'text-cyan-400' };
  }
  if (type.includes('lightSensor')) {
    return { icon: 'Sun', color: 'text-yellow-300' };
  }
  if (type.includes('doorLock')) {
    return { icon: 'Lock', color: 'text-red-400' };
  }
  if (type.includes('energyMeter') || type.includes('power')) {
    return { icon: 'Zap', color: 'text-purple-400' };
  }
  if (type.includes('alarm') || type.includes('security')) {
    return { icon: 'ShieldAlert', color: 'text-red-400' };
  }
  if (type.includes('colorController') || type.includes('RGB')) {
    return { icon: 'Palette', color: 'text-pink-400' };
  }
  if (type.includes('remote') || type.includes('scene')) {
    return { icon: 'Wifi', color: 'text-slate-400' };
  }
  
  return { icon: 'Power', color: 'text-primary-500' };
};

// Get device type configuration
export const getDeviceTypeConfig = (deviceType) => {
  if (!deviceTypesConfig) {
    // Return default if config not loaded yet
    return {
      value: 'string',
      valueRender: 'Value',
      ui: [],
      actions: {}
    };
  }
  
  // Try exact match first
  if (deviceTypesConfig[deviceType]) {
    return deviceTypesConfig[deviceType];
  }
  
  // Try partial match (e.g., if baseType is used)
  const partialMatch = Object.keys(deviceTypesConfig).find(key => 
    deviceType?.includes(key.split('.').pop())
  );
  
  if (partialMatch) {
    return deviceTypesConfig[partialMatch];
  }
  
  // Default fallback
  return {
    value: 'string',
    valueRender: 'Value',
    ui: [],
    actions: {}
  };
};

// Render value based on configuration
const renderValue = (value, valueRender, valueType) => {
  if (valueType === 'boolean') {
    const boolValue = Boolean(value);
    if (typeof valueRender === 'object') {
      return valueRender[String(boolValue)] || String(boolValue);
    }
    return String(boolValue);
  }
  
  if (valueType === 'number') {
    if (typeof valueRender === 'string') {
      return `${value}${valueRender}`;
    }
    return String(value);
  }
  
  if (valueType === 'object') {
    if (typeof value === 'object') {
      return valueRender || JSON.stringify(value);
    }
    return valueRender || String(value);
  }
  
  // string or default
  return String(value);
};

// Get the primary value to display for a device
export const getDeviceValue = (device) => {
  const props = device.properties || {};
  const deviceType = device.type || device.baseType || '';
  const config = getDeviceTypeConfig(deviceType);
  
  if (props.value === undefined) {
    return null;
  }
  
  return {
    value: props.value,
    type: config.value,
    label: renderValue(props.value, config.valueRender, config.value),
    rawConfig: config,
  };
};

// Get available actions for a device based on configuration
export const getDeviceActions = (device) => {
  const deviceActions = device.actions || {};
  const deviceType = device.type || device.baseType || '';
  const config = getDeviceTypeConfig(deviceType);
  const actionList = [];
  
  // Process UI elements from configuration
  if (config.ui && Array.isArray(config.ui)) {
    config.ui.forEach(uiElement => {
      // Button elements
      if (uiElement.button) {
        const actionName = config.actions[uiElement.button];
        if (actionName && actionName in deviceActions) {
          actionList.push({
            name: actionName,
            label: uiElement.label,
            type: 'button',
            configKey: uiElement.button,
            available: true,
          });
        }
      }
      
      // Slider elements
      if (uiElement.slider) {
        const actionName = config.actions[uiElement.slider];
        if (actionName && actionName in deviceActions) {
          actionList.push({
            name: actionName,
            label: uiElement.label,
            type: 'slider',
            configKey: uiElement.slider,
            available: true,
          });
        }
      }
    });
  }
  
  // Special case: if device has turnOn/turnOff, add toggle convenience
  if ('turnOn' in deviceActions && 'turnOff' in deviceActions) {
    // Only add if not already in list from config
    if (!actionList.find(a => a.name === 'turnOn' || a.name === 'turnOff')) {
      actionList.unshift({
        name: 'toggle',
        label: 'Toggle',
        type: 'toggle',
        available: true,
      });
    }
  }
  
  return actionList;
};

// Check if device is controllable
export const isControllableDevice = (device) => {
  const actions = getDeviceActions(device);
  return actions.length > 0;
};

// Format device state for display
export const formatDeviceState = (device) => {
  const value = getDeviceValue(device);
  const props = device.properties || {};
  
  const state = {
    primary: value,
    secondary: [],
  };
  
  // Add battery level if present
  if (props.batteryLevel !== undefined) {
    state.secondary.push({
      label: 'Battery',
      value: `${props.batteryLevel}%`,
      icon: 'Battery',
      critical: props.batteryLevel < 20,
    });
  }
  
  // Add power consumption if present
  if (props.power !== undefined && value?.type !== 'power') {
    state.secondary.push({
      label: 'Power',
      value: `${props.power} W`,
      icon: 'Zap',
    });
  }
  
  // Add energy if present
  if (props.energy !== undefined && value?.type !== 'energy') {
    state.secondary.push({
      label: 'Energy',
      value: `${props.energy} kWh`,
      icon: 'Activity',
    });
  }
  
  // Add target temperature for thermostats
  if (props.targetLevel !== undefined) {
    const unit = props.unit || '°C';
    state.secondary.push({
      label: 'Target',
      value: `${props.targetLevel}${unit}`,
      icon: 'Target',
    });
  }
  
  return state;
};
