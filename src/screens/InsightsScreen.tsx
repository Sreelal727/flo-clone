import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { getCycleData } from '../storage';
import { CycleData } from '../types';
import { calculateAverageCycleLength, calculateAveragePeriodLength } from '../cycleService';

const InsightsScreen = () => {
  const [cycles, setCycles] = useState<CycleData[]>([]);
  const [avgCycleLength, setAvgCycleLength] = useState<number>(0);
  const [avgPeriodLength, setAvgPeriodLength] = useState<number>(0);

  useEffect(() => {
    loadInsightsData();
  }, []);

  const loadInsightsData = async () => {
    try {
      const cycleData = await getCycleData();
      setCycles(cycleData);
      
      const avgCycle = calculateAverageCycleLength(cycleData);
      const avgPeriod = calculateAveragePeriodLength(cycleData);
      
      setAvgCycleLength(avgCycle);
      setAvgPeriodLength(avgPeriod);
    } catch (error) {
      console.error('Error loading insights data:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Insights</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Cycle Statistics</Text>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Average Cycle Length</Text>
          <Text style={styles.statValue}>{avgCycleLength} days</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Average Period Length</Text>
          <Text style={styles.statValue}>{avgPeriodLength} days</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Total Cycles Recorded</Text>
          <Text style={styles.statValue}>{cycles.length}</Text>
        </View>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Health Tips</Text>
        <Text style={styles.tipText}>
          • Track your symptoms to identify patterns in your cycle
        </Text>
        <Text style={styles.tipText}>
          • Regular exercise can help reduce period pain and improve mood
        </Text>
        <Text style={styles.tipText}>
          • Eating iron-rich foods can help replace iron lost during menstruation
        </Text>
        <Text style={styles.tipText}>
          • Getting enough sleep is important for hormone regulation
        </Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Cycle Phases</Text>
        <Text style={styles.phaseTitle}>Menstrual Phase (Days 1-5)</Text>
        <Text style={styles.phaseDescription}>
          This phase starts with the first day of your period and ends when bleeding stops. 
          Estrogen and progesterone levels are low.
        </Text>
        
        <Text style={styles.phaseTitle}>Follicular Phase (Days 1-13)</Text>
        <Text style={styles.phaseDescription}>
          The pituitary gland releases follicle-stimulating hormone (FSH), which stimulates 
          follicles in the ovary to grow and mature.
        </Text>
        
        <Text style={styles.phaseTitle}>Ovulation (Day 14)</Text>
        <Text style={styles.phaseDescription}>
          A surge in luteinizing hormone (LH) causes the release of the mature egg from the ovary. 
          This is your most fertile time.
        </Text>
        
        <Text style={styles.phaseTitle}>Luteal Phase (Days 15-28)</Text>
        <Text style={styles.phaseDescription}>
          After the egg is released, the follicle becomes the corpus luteum, which releases progesterone 
          and estrogen to prepare the uterine lining for a potential pregnancy.
        </Text>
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
    marginBottom: 16,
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  phaseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
    marginBottom: 4,
  },
  phaseDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default InsightsScreen;