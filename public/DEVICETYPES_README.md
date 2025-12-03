# Device Types Configuration

This `devicetypes.json` file is a configuration file that defines how different HC3 device types should be displayed and controlled in the PWA.

## Location

- **Path**: `/public/devicetypes.json`
- **Loading**: Loaded at runtime from the public folder
- **Updates**: Can be modified without rebuilding the app (refresh browser to reload)

## Configuration Structure

Each device type has the following structure:

```json
{
  "com.fibaro.deviceType": {
    "value": "string|number|boolean|object",
    "valueRender": "Display format or object for rendering",
    "ui": [
      {"button": "actionKey", "label": "Button Label"},
      {"slider": "actionKey", "label": "Slider Label"}
    ],
    "actions": {
      "actionKey": "actualActionName"
    }
  }
}
```

## Fields Explained

### `value`
Type of the device's primary value:
- `"boolean"` - True/false state (switches, sensors)
- `"number"` - Numeric value (temperature, level, percentage)
- `"string"` - Text value (mode, status)
- `"object"` - Complex value (RGB color, weather data)

### `valueRender`
How to display the value:

**For booleans:**
```json
"valueRender": { "true": "Open", "false": "Closed" }
```

**For numbers:**
```json
"valueRender": "°C"  // Appended to value: "22°C"
```

**For strings/objects:**
```json
"valueRender": "Status"  // Label or fallback text
```

### `ui`
Array of UI elements to display:

**Button:**
```json
{"button": "turnOn", "label": "Turn On"}
```

**Slider:**
```json
{"slider": "setValue", "label": "Set Level"}
```

### `actions`
Maps UI action keys to actual HC3 action names:
```json
"actions": {
  "turnOn": "turnOn",    // UI key -> HC3 action
  "turnOff": "turnOff"
}
```

## Examples

### Binary Switch
```json
"com.fibaro.binarySwitch": {
  "value": "boolean",
  "valueRender": { "true": "On", "false": "Off"},
  "ui": [
    {"button": "turnOn", "label": "Turn On"},
    {"button": "turnOff", "label": "Turn Off"}
  ],
  "actions": {
    "turnOn": "turnOn",
    "turnOff": "turnOff"
  }
}
```

### Multilevel Switch (Dimmer)
```json
"com.fibaro.multilevelSwitch": {
  "value": "number",
  "valueRender": "%",
  "ui": [
    {"slider": "setValue", "label": "Set Value"},
    {"button": "turnOn", "label": "Turn On"},
    {"button": "turnOff", "label": "Turn Off"}
  ],
  "actions": {
    "setValue": "setValue",
    "turnOn": "turnOn",
    "turnOff": "turnOff"
  }
}
```

### Temperature Sensor (Read-only)
```json
"com.fibaro.temperatureSensor": {
  "value": "number",
  "valueRender": "°C",
  "actions": {}
}
```

## Adding a New Device Type

1. Identify the device type from HC3 (e.g., `com.fibaro.newDevice`)
2. Determine the value type (boolean/number/string/object)
3. Define how the value should be displayed
4. List the UI elements needed (buttons, sliders)
5. Map UI actions to HC3 actions
6. Add to `devicetypes.json`
7. Refresh the browser

Example:
```json
"com.fibaro.garage": {
  "value": "boolean",
  "valueRender": { "true": "Open", "false": "Closed"},
  "ui": [
    {"button": "open", "label": "Open"},
    {"button": "close", "label": "Close"}
  ],
  "actions": {
    "open": "open",
    "close": "close"
  }
}
```

## Special Features

### Toggle Convenience
If a device has both `turnOn` and `turnOff` actions, a toggle switch is automatically displayed, even if not explicitly defined in the UI.

### Automatic Fallback
If a device type is not found in the configuration, a generic display is used with minimal functionality.

## Testing Changes

1. Edit `public/devicetypes.json`
2. Save the file
3. Refresh your browser (Ctrl+R or Cmd+R)
4. The new configuration will be loaded

No rebuild required! 🎉
