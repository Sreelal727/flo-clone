import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { predefinedSymptoms } from '../symptomsService';
import { Symptom } from '../types';
import { saveSymptomEntries } from '../storage';
import { getSymptomEntries } from '../storage';

interface SymptomTrackerProps {
  date: string; // ISO date string
  onSymptomsLogged: () => void;
}

const SymptomTracker: React.FC<SymptomTrackerProps> = ({ date, onSymptomsLogged }) => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const toggleSymptom = (symptomId: string) => {
    if (selectedSymptoms.includes(symptomId)) {
      setSelectedSymptoms(selectedSymptoms.filter(id => id !== symptomId));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptomId]);
    }
  };

  const saveSymptoms = async () => {
    try {
      // Get existing symptom entries
      const existingEntries = await getSymptomEntries();
      
      // Create new entry or update existing one for this date
      const updatedEntries = [...existingEntries];
      const existingEntryIndex = updatedEntries.findIndex(entry => entry.date === date);
      
      if (existingEntryIndex >= 0) {
        // Update existing entry
        updatedEntries[existingEntryIndex].symptoms = selectedSymptoms;
      } else {
        // Create new entry
        updatedEntries.push({
          date,
          symptoms: selectedSymptoms,
        });
      }
      
      // Save to storage
      await saveSymptomEntries(updatedEntries);
      
      Alert.alert('Success', `Symptoms logged for ${date}`);
      onSymptomsLogged();
    } catch (error) {
      console.error('Error saving symptoms:', error);
      Alert.alert('Error', 'Failed to save symptoms');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Track Symptoms</Text>
      <Text style={styles.dateLabel}>{new Date(date).toLocaleDateString()}</Text>
      
      <ScrollView style={styles.symptomsContainer}>
        <View style={styles.symptomsGrid}>
          {predefinedSymptoms.map((symptom) => (
            <TouchableOpacity
              key={symptom.id}
              style={[
                styles.symptomButton,
                selectedSymptoms.includes(symptom.id) && styles.selectedSymptom
              ]}
              onPress={() => toggleSymptom(symptom.id)}
            >
              <Text style={[
                styles.symptomText,
                selectedSymptoms.includes(symptom.id) && styles.selectedSymptomText
              ]}>
                {symptom.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      
      <TouchableOpacity style={styles.saveButton} onPress={saveSymptoms}>
        <Text style={styles.saveButtonText}>Save Symptoms</Text>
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
    marginBottom: 8,
    textAlign: 'center',
  },
  dateLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  symptomsContainer: {
    maxHeight: 300,
  },
  symptomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  symptomButton: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    margin: 4,
    minWidth: '45%',
    alignItems: 'center',
  },
  selectedSymptom: {
    backgroundColor: '#e91e63',
  },
  symptomText: {
    color: '#333',
    fontSize: 14,
    textAlign: 'center',
  },
  selectedSymptomText: {
    color: 'white',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#4caf50',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SymptomTracker;