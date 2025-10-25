# Flo Clone - Menstrual Cycle Tracker

A privacy-focused mobile application for tracking menstrual cycles, similar to the Flo app, with all data stored locally on the device.

## Features

- **Cycle Tracking**: Log and monitor menstrual cycles
- **Symptom Logging**: Track physical and emotional symptoms throughout the cycle
- **Predictions**: Smart predictions for upcoming periods and ovulation dates
- **Calendar View**: Visual representation of cycle data
- **Insights & Statistics**: Analyze cycle patterns and health information
- **Privacy First**: All data stored locally, no cloud synchronization

## Technology Stack

- React Native with Expo
- TypeScript
- AsyncStorage for local data storage
- React Navigation for app navigation
- React Native Calendars for calendar visualization

## Data Privacy

All user data is stored locally on the device using AsyncStorage. No personal information is collected or transmitted to external servers, ensuring complete privacy.

## Screens

1. **Home**: Dashboard with current cycle day and predictions
2. **Calendar**: Visual calendar view of cycle data
3. **Symptoms**: Log daily symptoms and feelings
4. **Insights**: Statistics and cycle analysis
5. **Profile**: App settings and configuration

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Scan the QR code with Expo Go app on your mobile device

## Building for Android

1. Prebuild the project:
   ```bash
   npx expo prebuild --platform android
   ```

2. Build the APK:
   ```bash
   cd android && ./gradlew assembleDebug
   ```

## Building for iOS

1. Prebuild the project:
   ```bash
   npx expo prebuild --platform ios
   ```

2. Open the project in Xcode and build from there

## Local Data Storage

All data is stored using AsyncStorage in the following keys:
- `@FloClone:cycle_data` - Cycle information
- `@FloClone:symptom_entries` - Daily symptom logs
- `@FloClone:predictions` - Cycle predictions
- `@FloClone:settings` - User preferences

## Contributing

This is a solo project focused on privacy-preserving menstrual cycle tracking.

## License

This project is open source and available under the MIT License.