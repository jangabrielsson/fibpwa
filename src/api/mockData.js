// Mock data for development without backend
// This simulates responses from the HC3 system

export const mockSystemInfo = {
  serialNumber: "HC3-00000422",
  platform: "HC3",
  hcName: "HC3-00000422",
  softVersion: "5.190.36",
  sunsetHour: "14:54",
  sunriseHour: "08:20",
  temperatureUnit: "C",
  online: false
};

export const mockDevices = [
  {
    id: 46,
    name: "Keyfob",
    roomID: 219,
    type: "com.fibaro.FGKF601",
    enabled: true,
    visible: true,
    properties: {
      batteryLevel: 37,
      deviceIcon: 117,
    },
    actions: {
      reconfigure: 0,
      updateFirmware: 1
    }
  },
  {
    id: 277,
    name: "Living Room Light",
    roomID: 219,
    type: "com.fibaro.binarySwitch",
    enabled: true,
    visible: true,
    properties: {
      value: false,
      power: 0,
      energy: 0
    },
    actions: {
      turnOn: 0,
      turnOff: 0,
      toggle: 0
    }
  },
  {
    id: 353,
    name: "Thermostat",
    roomID: 219,
    type: "com.fibaro.thermostat",
    enabled: true,
    visible: true,
    properties: {
      value: 22,
      targetLevel: 22,
      unit: "C"
    },
    actions: {
      setTargetLevel: 1
    }
  }
];

export const mockRooms = [
  {
    id: 219,
    name: "Default Room",
    icon: "room_boy",
    iconColor: "purple",
    category: "pantry"
  },
  {
    id: 220,
    name: "Test",
    icon: "Hallway",
    iconColor: "purple",
    category: "porch"
  },
  {
    id: 261,
    name: "Test Room2",
    icon: "unsigned",
    iconColor: "",
    category: "other"
  }
];

export const mockScenes = [
  {
    id: 27,
    name: "Good Morning",
    roomId: 219,
    enabled: true,
    isRunning: false,
    icon: "scene_block"
  },
  {
    id: 82,
    name: "Energy Monitor",
    roomId: 219,
    enabled: true,
    isRunning: false,
    icon: "scene_block"
  },
  {
    id: 88,
    name: "Test Scene",
    roomId: 219,
    enabled: true,
    isRunning: false,
    icon: "scene_block"
  }
];

export const mockWeather = {
  Temperature: 5.3,
  TemperatureUnit: "C",
  Humidity: 78.3,
  Wind: 7.92,
  WindUnit: "km/h",
  WeatherCondition: "cloudy",
  ConditionCode: 30
};

export const mockVariables = [
  {
    name: "A",
    value: "0",
    readOnly: false
  },
  {
    name: "B",
    value: "42",
    readOnly: false
  },
  {
    name: "DayTime",
    value: "Day",
    readOnly: false
  }
];
