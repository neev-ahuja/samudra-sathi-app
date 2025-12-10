# Samudra Sathi 🌊

**Samudra Sathi** is a comprehensive mobile application designed to ensure the safety and well-being of coastal communities and fishermen. The app acts as a vital companion ("Sathi"), providing real-time situational awareness, hazard alerts, and disaster management resources.

## 🚀 Features

### 📊 Live Situational Dashboard
- **Active Warnings**: Get instant notifications about active coastal flood warnings and other marine hazards.
- **Weather Updates**: Stay informed with real-time weather conditions relevant to coastal areas.
- **Mock & Live Location**: Automatic switching between mock location (for testing) and live GPS tracking for precise alerts.

### 🗺️ Interactive Safety Map
- **Hazard Visualization**: View high-risk zones, such as "High Waves", "Coastal Flooding", and "Debris," directly on the map.
- **Safe Zones**: Locate nearest relief camps, shelters, and medical aid stations.
- **User Tracking**: Real-time user location tracking to provide context-aware alerts.

### 📢 Incident Reporting
- **Community Driven**: Users can report new hazards to warn others in the community.
- **Rich Data**: Reports include hazard type (e.g., Tsunami, Cyclone, Oil Spill), description, precise location, and photos.
- **Offline Mode**: Submit reports even without internet connectivity; data syncs automatically when online.

### 📚 Knowledge Hub
- **Disaster Guides**: Access educational resources on how to handle various emergencies like Cyclones, Coastal Floods, and Marine Life safety.
- **Visual Aids**: easy-to-understand guides with illustrations.

### 📡 Community Feed
- **Live Updates**: See a feed of hazard reports submitted by other users nearby.
- **Distance Aware**: Reports show the distance from your current location.

## 🛠️ Technology Stack

- **Frontend**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **Maps**: `react-native-maps` for interactive mapping.
- **HTTP Client**: `axios` for API integration.
- **Styling**: Custom styling with `StyleSheet`.

## 📱 Installation & Setup

1. **Prerequisites**
   - Node.js (v18 or newer)
   - npm or yarn
   - [Expo Go](https://expo.dev/go) app on your mobile device (or an Android/iOS emulator).

2. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd samudra-sathi-app
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Start the Application**
   ```bash
   npx expo start
   ```

5. **Run on Device**
   - Scan the QR code with the **Expo Go** app (Android) or Camera (iOS).
   - Press `a` to run on Android Emulator.
   - Press `i` to run on iOS Simulator.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.

---
*Stay Safe, Stay Informed with Samudra Sathi.*
