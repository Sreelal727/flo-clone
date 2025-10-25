import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { getCycleData } from '../storage';
import { CycleData } from '../types';
import { getCurrentCycleDay } from '../cycleService';
import PeriodLogForm from '../components/PeriodLogForm';
import SymptomTracker from '../components/SymptomTracker';
import PredictionsCard from '../components/PredictionsCard';

const HomeScreen = () => {
  const [cycles, setCycles] = useState<CycleData[]>([]);
  const [currentCycleDay, setCurrentCycleDay] = useState<number | null>(null);
  const [showPeriodForm, setShowPeriodForm] = useState(false);
  const [showSymptomTracker, setShowSymptomTracker] = useState(false);

  useEffect(() => {
    loadCycleData();
  }, []);

  const loadCycleData = async () => {
    try {
      const cycleData = await getCycleData();
      setCycles(cycleData);
      
      // Get current cycle day
      const today = new Date();
      const { cycleDay } = getCurrentCycleDay(today, cycleData);
      setCurrentCycleDay(cycleDay);
    } catch (error) {
      console.error('Error loading cycle data:', error);
    }
  };

  const handlePeriodLogComplete = () => {
    setShowPeriodForm(false);
    loadCycleData(); // Refresh data
  };

  const handleSymptomsLogged = () => {
    setShowSymptomTracker(false);
    loadCycleData(); // Refresh data
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Today</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Cycle Day</Text>
        <Text style={styles.cycleDay}>{currentCycleDay ? currentCycleDay : '--'}</Text>
        {currentCycleDay && (
          <Text style={styles.cycleStatus}>
            {currentCycleDay <= 5 ? 'Period' : 'Follicular Phase'}
          </Text>
        )}
      </View>

      <PredictionsCard />

      <TouchableOpacity 
        style={styles.button}
        onPress={() => setShowPeriodForm(true)}
      >
        <Text style={styles.buttonText}>Log Period</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.secondaryButton]}
        onPress={() => setShowSymptomTracker(true)}
      >
        <Text style={styles.buttonText}>Log Symptoms</Text>
      </TouchableOpacity>

      {/* Period Log Modal */}
      <Modal
        visible={showPeriodForm}
        animationType="slide"
        onRequestClose={() => setShowPeriodForm(false)}
      >
        <View style={styles.modalContainer}>
          <PeriodLogForm onLogComplete={handlePeriodLogComplete} />
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => setShowPeriodForm(false)}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* Symptom Tracker Modal */}
      <Modal
        visible={showSymptomTracker}
        animationType="slide"
        onRequestClose={() => setShowSymptomTracker(false)}
      >
        <View style={styles.modalContainer}>
          <SymptomTracker 
            date={new Date().toISOString().split('T')[0]} 
            onSymptomsLogged={handleSymptomsLogged} 
          />
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => setShowSymptomTracker(false)}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  card: {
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
  cardTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  cycleDay: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#e91e63',
    textAlign: 'center',
  },
  cycleStatus: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#e91e63',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#4caf50',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  closeButton: {
    backgroundColor: '#9e9e9e',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    margin: 16,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;