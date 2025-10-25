import AsyncStorage from '@react-native-async-storage/async-storage';
import { CycleData, SymptomEntry, PredictionData, AppSettings } from './types';

const CYCLE_DATA_KEY = '@FloClone:cycle_data';
const SYMPTOM_ENTRIES_KEY = '@FloClone:symptom_entries';
const PREDICTIONS_KEY = '@FloClone:predictions';
const SETTINGS_KEY = '@FloClone:settings';

// Cycle Data Functions
export const saveCycleData = async (cycleData: CycleData[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(CYCLE_DATA_KEY, JSON.stringify(cycleData));
  } catch (error) {
    console.error('Error saving cycle data:', error);
    throw error;
  }
};

export const getCycleData = async (): Promise<CycleData[]> => {
  try {
    const data = await AsyncStorage.getItem(CYCLE_DATA_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting cycle data:', error);
    return [];
  }
};

// Symptom Entries Functions
export const saveSymptomEntries = async (symptomEntries: SymptomEntry[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(SYMPTOM_ENTRIES_KEY, JSON.stringify(symptomEntries));
  } catch (error) {
    console.error('Error saving symptom entries:', error);
    throw error;
  }
};

export const getSymptomEntries = async (): Promise<SymptomEntry[]> => {
  try {
    const data = await AsyncStorage.getItem(SYMPTOM_ENTRIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting symptom entries:', error);
    return [];
  }
};

// Predictions Functions
export const savePredictions = async (predictions: PredictionData): Promise<void> => {
  try {
    await AsyncStorage.setItem(PREDICTIONS_KEY, JSON.stringify(predictions));
  } catch (error) {
    console.error('Error saving predictions:', error);
    throw error;
  }
};

export const getPredictions = async (): Promise<PredictionData | null> => {
  try {
    const data = await AsyncStorage.getItem(PREDICTIONS_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting predictions:', error);
    return null;
  }
};

// Settings Functions
export const saveSettings = async (settings: AppSettings): Promise<void> => {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
    throw error;
  }
};

export const getSettings = async (): Promise<AppSettings | null> => {
  try {
    const data = await AsyncStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting settings:', error);
    return null;
  }
};

// Initialize default settings if they don't exist
export const initializeDefaultSettings = async (): Promise<AppSettings> => {
  const existingSettings = await getSettings();
  if (existingSettings) {
    return existingSettings;
  }
  
  const defaultSettings: AppSettings = {
    cycleLength: 28,
    periodLength: 5,
    lutealPhaseLength: 14,
  };
  
  await saveSettings(defaultSettings);
  return defaultSettings;
};