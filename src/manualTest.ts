/**
 * Manual Test Script for Flo Clone App
 * 
 * This script tests the core functionality of the app by running through
 * the main features and verifying they work as expected.
 */

import { 
  saveCycleData, 
  getCycleData, 
  saveSymptomEntries, 
  getSymptomEntries,
  savePredictions,
  getPredictions,
  saveSettings,
  getSettings
} from './storage';
import { CycleData, SymptomEntry, PredictionData, AppSettings, FlowLevel } from './types';
import { calculateAverageCycleLength, calculateAveragePeriodLength, predictNextCycle } from './cycleService';

async function runManualTests() {
  console.log('Starting manual tests for Flo Clone app...\n');

  try {
    // Test 1: Settings functionality
    console.log('Test 1: Testing settings functionality');
    const testSettings: AppSettings = {
      cycleLength: 28,
      periodLength: 5,
      lutealPhaseLength: 14,
    };
    
    await saveSettings(testSettings);
    const retrievedSettings = await getSettings();
    
    if (JSON.stringify(testSettings) === JSON.stringify(retrievedSettings)) {
      console.log('✓ Settings save/retrieve test passed');
    } else {
      console.log('✗ Settings save/retrieve test failed');
    }

    // Test 2: Cycle data functionality
    console.log('\nTest 2: Testing cycle data functionality');
    const testCycles: CycleData[] = [
      {
        id: '1',
        startDate: '2023-01-01',
        endDate: '2023-01-05',
        symptoms: [],
        flow: FlowLevel.Medium,
      },
      {
        id: '2',
        startDate: '2023-01-29',
        endDate: '2023-02-02',
        symptoms: [],
        flow: FlowLevel.Heavy,
      }
    ];
    
    await saveCycleData(testCycles);
    const retrievedCycles = await getCycleData();
    
    if (JSON.stringify(testCycles) === JSON.stringify(retrievedCycles)) {
      console.log('✓ Cycle data save/retrieve test passed');
    } else {
      console.log('✗ Cycle data save/retrieve test failed');
    }

    // Test 3: Symptom entries functionality
    console.log('\nTest 3: Testing symptom entries functionality');
    const testSymptoms: SymptomEntry[] = [
      {
        date: '2023-01-01',
        symptoms: ['cramps', 'headache'],
      },
      {
        date: '2023-01-02',
        symptoms: ['bloating'],
      }
    ];
    
    await saveSymptomEntries(testSymptoms);
    const retrievedSymptoms = await getSymptomEntries();
    
    if (JSON.stringify(testSymptoms) === JSON.stringify(retrievedSymptoms)) {
      console.log('✓ Symptom entries save/retrieve test passed');
    } else {
      console.log('✗ Symptom entries save/retrieve test failed');
    }

    // Test 4: Predictions functionality
    console.log('\nTest 4: Testing predictions functionality');
    const testPredictions: PredictionData = {
      nextPeriodStart: '2023-03-01',
      nextPeriodEnd: '2023-03-05',
      nextOvulation: '2023-02-16',
      cycleLength: 28,
      periodLength: 5,
    };
    
    await savePredictions(testPredictions);
    const retrievedPredictions = await getPredictions();
    
    if (JSON.stringify(testPredictions) === JSON.stringify(retrievedPredictions)) {
      console.log('✓ Predictions save/retrieve test passed');
    } else {
      console.log('✗ Predictions save/retrieve test failed');
    }

    // Test 5: Cycle calculations
    console.log('\nTest 5: Testing cycle calculations');
    const avgCycleLength = calculateAverageCycleLength(testCycles);
    const avgPeriodLength = calculateAveragePeriodLength(testCycles);
    
    console.log(`Average cycle length: ${avgCycleLength} days`);
    console.log(`Average period length: ${avgPeriodLength} days`);
    
    if (avgCycleLength === 28 && avgPeriodLength === 5) {
      console.log('✓ Cycle calculations test passed');
    } else {
      console.log('✗ Cycle calculations test failed');
    }

    // Test 6: Prediction generation
    console.log('\nTest 6: Testing prediction generation');
    const generatedPredictions = predictNextCycle(testCycles, testSettings);
    console.log('Generated predictions:', generatedPredictions);
    
    if (generatedPredictions && generatedPredictions.cycleLength && generatedPredictions.periodLength) {
      console.log('✓ Prediction generation test passed');
    } else {
      console.log('✗ Prediction generation test failed');
    }

    console.log('\nManual tests completed!');
  } catch (error) {
    console.error('Error during manual tests:', error);
  }
}

// Run the tests
runManualTests();