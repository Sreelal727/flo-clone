import { 
  saveCycleData, 
  getCycleData, 
  saveSymptomEntries, 
  getSymptomEntries,
  savePredictions,
  getPredictions,
  saveSettings,
  getSettings,
  initializeDefaultSettings
} from './storage';
import { CycleData, SymptomEntry, PredictionData, AppSettings, FlowLevel } from './types';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  default: {
    setItem: jest.fn(),
    getItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
  },
}));

describe('Storage Functions', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  test('should save and retrieve cycle data', async () => {
    const mockCycleData: CycleData[] = [
      {
        id: '1',
        startDate: '2023-01-01',
        endDate: '2023-01-05',
        symptoms: [],
        flow: FlowLevel.Medium,
      },
    ];

    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    AsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockCycleData));

    await saveCycleData(mockCycleData);
    const result = await getCycleData();

    expect(AsyncStorage.setItem).toHaveBeenCalledWith('@FloClone:cycle_data', JSON.stringify(mockCycleData));
    expect(result).toEqual(mockCycleData);
  });

  test('should save and retrieve symptom entries', async () => {
    const mockSymptomEntries: SymptomEntry[] = [
      {
        date: '2023-01-01',
        symptoms: ['cramps', 'headache'],
      },
    ];

    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    AsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockSymptomEntries));

    await saveSymptomEntries(mockSymptomEntries);
    const result = await getSymptomEntries();

    expect(AsyncStorage.setItem).toHaveBeenCalledWith('@FloClone:symptom_entries', JSON.stringify(mockSymptomEntries));
    expect(result).toEqual(mockSymptomEntries);
  });

  test('should save and retrieve predictions', async () => {
    const mockPredictions: PredictionData = {
      nextPeriodStart: '2023-02-01',
      nextPeriodEnd: '2023-02-05',
      nextOvulation: '2023-01-18',
      cycleLength: 28,
      periodLength: 5,
    };

    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    AsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockPredictions));

    await savePredictions(mockPredictions);
    const result = await getPredictions();

    expect(AsyncStorage.setItem).toHaveBeenCalledWith('@FloClone:predictions', JSON.stringify(mockPredictions));
    expect(result).toEqual(mockPredictions);
  });

  test('should save and retrieve settings', async () => {
    const mockSettings: AppSettings = {
      cycleLength: 28,
      periodLength: 5,
      lutealPhaseLength: 14,
    };

    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    AsyncStorage.getItem.mockResolvedValue(JSON.stringify(mockSettings));

    await saveSettings(mockSettings);
    const result = await getSettings();

    expect(AsyncStorage.setItem).toHaveBeenCalledWith('@FloClone:settings', JSON.stringify(mockSettings));
    expect(result).toEqual(mockSettings);
  });

  test('should initialize default settings if none exist', async () => {
    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    AsyncStorage.getItem.mockResolvedValue(null);

    const result = await initializeDefaultSettings();

    const defaultSettings: AppSettings = {
      cycleLength: 28,
      periodLength: 5,
      lutealPhaseLength: 14,
    };

    expect(AsyncStorage.setItem).toHaveBeenCalledWith('@FloClone:settings', JSON.stringify(defaultSettings));
    expect(result).toEqual(defaultSettings);
  });
});