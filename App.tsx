import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View } from 'react-native';
import { initializeDefaultSettings } from './src/storage';

// Import screens
import HomeScreen from './src/screens/HomeScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import SymptomsScreen from './src/screens/SymptomsScreen';
import InsightsScreen from './src/screens/InsightsScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initializeDefaultSettings();
        setIsReady(true);
      } catch (error) {
        console.error('Error initializing app:', error);
        setIsReady(true); // Still set to ready to show the app even if initialization fails
      }
    };

    initializeApp();
  }, []);

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading Flo Clone...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#e91e63',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{
            tabBarLabel: 'Home',
            tabBarAccessibilityLabel: 'Home',
          }} 
        />
        <Tab.Screen 
          name="Calendar" 
          component={CalendarScreen} 
          options={{
            tabBarLabel: 'Calendar',
            tabBarAccessibilityLabel: 'Calendar',
          }} 
        />
        <Tab.Screen 
          name="Symptoms" 
          component={SymptomsScreen} 
          options={{
            tabBarLabel: 'Symptoms',
            tabBarAccessibilityLabel: 'Log Symptoms',
          }} 
        />
        <Tab.Screen 
          name="Insights" 
          component={InsightsScreen} 
          options={{
            tabBarLabel: 'Insights',
            tabBarAccessibilityLabel: 'Insights and Predictions',
          }} 
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{
            tabBarLabel: 'Profile',
            tabBarAccessibilityLabel: 'Profile and Settings',
          }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});