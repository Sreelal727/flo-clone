import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { predefinedSymptoms } from '../symptomsService';
import { Symptom } from '../types';

const SymptomsScreen = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const toggleSymptom = (symptomId: string) => {
    if (selectedSymptoms.includes(symptomId)) {
      setSelectedSymptoms(selectedSymptoms.filter(id => id !== symptomId));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptomId]);
    }
  };

  const saveSymptoms = () => {
    Alert.alert(
      'Symptoms Logged',
      `You've logged ${selectedSymptoms.length} symptoms for today.`,
      [{ text: 'OK' }]
    );
    // In a real app, we would save to storage here
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Log Symptoms</Text>
      <Text style={styles.subtitle}>How are you feeling today?</Text>
      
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
      
      <TouchableOpacity style={styles.saveButton} onPress={saveSymptoms}>
        <Text style={styles.saveButtonText}>Save Symptoms</Text>
      </TouchableOpacity>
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  symptomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  symptomButton: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    margin: 4,
    minWidth: '45%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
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
    marginTop: 24,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SymptomsScreen;