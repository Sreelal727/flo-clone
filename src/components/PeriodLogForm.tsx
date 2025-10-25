import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { FlowLevel } from '../types';
import { saveCycleData } from '../storage';
import { getCycleData } from '../storage';

interface PeriodLogFormProps {
  onLogComplete: () => void;
}

const PeriodLogForm: React.FC<PeriodLogFormProps> = ({ onLogComplete }) => {
  const [flowLevel, setFlowLevel] = useState<FlowLevel>(FlowLevel.None);
  const [isPeriodDay, setIsPeriodDay] = useState(false);

  const handleLogPeriod = async () => {
    try {
      // Get existing cycle data
      const existingCycles = await getCycleData();
      
      // Create new cycle entry
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
      const newCycle = {
        id: Date.now().toString(),
        startDate: today,
        flow: flowLevel,
        symptoms: [],
      };
      
      // Add to existing cycles
      const updatedCycles = [...existingCycles, newCycle];
      
      // Save to storage
      await saveCycleData(updatedCycles);
      
      Alert.alert('Success', 'Period data logged successfully!');
      onLogComplete();
    } catch (error) {
      console.error('Error logging period:', error);
      Alert.alert('Error', 'Failed to log period data');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log Period</Text>
      
      <View style={styles.questionContainer}>
        <Text style={styles.question}>Is today a period day?</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.choiceButton, isPeriodDay && styles.selectedButton]}
            onPress={() => setIsPeriodDay(true)}
          >
            <Text style={[styles.choiceText, isPeriodDay && styles.selectedText]}>Yes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.choiceButton, !isPeriodDay && styles.selectedButton]}
            onPress={() => setIsPeriodDay(false)}
          >
            <Text style={[styles.choiceText, !isPeriodDay && styles.selectedText]}>No</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {isPeriodDay && (
        <View style={styles.questionContainer}>
          <Text style={styles.question}>Flow Level</Text>
          <View style={styles.flowOptions}>
            <TouchableOpacity
              style={[styles.flowButton, flowLevel === FlowLevel.Light && styles.selectedFlowButton]}
              onPress={() => setFlowLevel(FlowLevel.Light)}
            >
              <Text style={[styles.flowText, flowLevel === FlowLevel.Light && styles.selectedFlowText]}>Light</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.flowButton, flowLevel === FlowLevel.Medium && styles.selectedFlowButton]}
              onPress={() => setFlowLevel(FlowLevel.Medium)}
            >
              <Text style={[styles.flowText, flowLevel === FlowLevel.Medium && styles.selectedFlowText]}>Medium</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.flowButton, flowLevel === FlowLevel.Heavy && styles.selectedFlowButton]}
              onPress={() => setFlowLevel(FlowLevel.Heavy)}
            >
              <Text style={[styles.flowText, flowLevel === FlowLevel.Heavy && styles.selectedFlowText]}>Heavy</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      
      <TouchableOpacity style={styles.logButton} onPress={handleLogPeriod}>
        <Text style={styles.logButtonText}>Log Period Data</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  questionContainer: {
    marginBottom: 20,
  },
  question: {
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  choiceButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
    marginHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#e91e63',
  },
  choiceText: {
    fontSize: 16,
    color: '#666',
  },
  selectedText: {
    color: 'white',
    fontWeight: 'bold',
  },
  flowOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flowButton: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
    marginHorizontal: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedFlowButton: {
    backgroundColor: '#e91e63',
  },
  flowText: {
    fontSize: 14,
    color: '#666',
  },
  selectedFlowText: {
    color: 'white',
    fontWeight: 'bold',
  },
  logButton: {
    backgroundColor: '#4caf50',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  logButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PeriodLogForm;