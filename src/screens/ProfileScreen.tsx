import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity, Alert } from 'react-native';
import { getSettings, saveSettings } from '../storage';
import { AppSettings } from '../types';

const ProfileScreen = () => {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedSettings = await getSettings();
      if (savedSettings) {
        setSettings(savedSettings);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const updateSetting = async (key: keyof AppSettings, value: number) => {
    if (!settings) return;
    
    const updatedSettings = { ...settings, [key]: value };
    setSettings(updatedSettings);
    
    try {
      await saveSettings(updatedSettings);
      Alert.alert('Success', 'Settings updated successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      Alert.alert('Error', 'Failed to save settings');
    }
  };

  const toggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
  };

  if (!settings) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Profile & Settings</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cycle Settings</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Average Cycle Length</Text>
          <View style={styles.valueContainer}>
            <TouchableOpacity 
              style={styles.valueButton}
              onPress={() => updateSetting('cycleLength', Math.max(21, settings.cycleLength - 1))}
            >
              <Text style={styles.valueButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.settingValue}>{settings.cycleLength} days</Text>
            <TouchableOpacity 
              style={styles.valueButton}
              onPress={() => updateSetting('cycleLength', Math.min(35, settings.cycleLength + 1))}
            >
              <Text style={styles.valueButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Period Length</Text>
          <View style={styles.valueContainer}>
            <TouchableOpacity 
              style={styles.valueButton}
              onPress={() => updateSetting('periodLength', Math.max(2, settings.periodLength - 1))}
            >
              <Text style={styles.valueButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.settingValue}>{settings.periodLength} days</Text>
            <TouchableOpacity 
              style={styles.valueButton}
              onPress={() => updateSetting('periodLength', Math.min(10, settings.periodLength + 1))}
            >
              <Text style={styles.valueButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Luteal Phase Length</Text>
          <View style={styles.valueContainer}>
            <TouchableOpacity 
              style={styles.valueButton}
              onPress={() => updateSetting('lutealPhaseLength', Math.max(10, settings.lutealPhaseLength - 1))}
            >
              <Text style={styles.valueButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.settingValue}>{settings.lutealPhaseLength} days</Text>
            <TouchableOpacity 
              style={styles.valueButton}
              onPress={() => updateSetting('lutealPhaseLength', Math.min(16, settings.lutealPhaseLength + 1))}
            >
              <Text style={styles.valueButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Period Reminders</Text>
          <Switch
            trackColor={{ false: '#767577', true: '#e91e63' }}
            thumbColor={notificationsEnabled ? '#f4f3f4' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleNotifications}
            value={notificationsEnabled}
          />
        </View>
        
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Symptom Check-ins</Text>
          <Switch
            trackColor={{ false: '#767577', true: '#e91e63' }}
            thumbColor={notificationsEnabled ? '#f4f3f4' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleNotifications}
            value={notificationsEnabled}
          />
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        
        <TouchableOpacity style={styles.aboutButton}>
          <Text style={styles.aboutButtonText}>Privacy Policy</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.aboutButton}>
          <Text style={styles.aboutButtonText}>Terms of Service</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.aboutButton}>
          <Text style={styles.aboutButtonText}>Contact Support</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.version}>Flo Clone v1.0.0</Text>
        <Text style={styles.copyright}>All data stored locally on your device</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingLabel: {
    fontSize: 16,
    color: '#666',
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueButton: {
    backgroundColor: '#e91e63',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  valueButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  settingValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 16,
  },
  aboutButton: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  aboutButtonText: {
    fontSize: 16,
    color: '#e91e63',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  version: {
    fontSize: 14,
    color: '#999',
  },
  copyright: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});

export default ProfileScreen;