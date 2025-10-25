import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getPredictions, getCycleData, getSettings } from '../storage';
import { PredictionData } from '../types';
import { predictNextCycle } from '../cycleService';

interface PredictionsCardProps {
  onPredictionsUpdate?: (predictions: PredictionData) => void;
}

const PredictionsCard: React.FC<PredictionsCardProps> = ({ onPredictionsUpdate }) => {
  const [predictions, setPredictions] = useState<PredictionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPredictions();
  }, []);

  const loadPredictions = async () => {
    try {
      setLoading(true);
      const predData = await getPredictions();
      const cycleData = await getCycleData();
      const settings = await getSettings();
      
      let currentPredictions = predData;
      
      // If no predictions exist, generate them
      if (!predData && settings) {
        currentPredictions = predictNextCycle(cycleData, settings);
      }
      
      setPredictions(currentPredictions || null);
      
      // Notify parent of update if callback provided
      if (currentPredictions && onPredictionsUpdate) {
        onPredictionsUpdate(currentPredictions);
      }
    } catch (error) {
      console.error('Error loading predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Predictions</Text>
        <Text>Loading predictions...</Text>
      </View>
    );
  }

  if (!predictions) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Predictions</Text>
        <Text style={styles.noData}>Not enough data to make predictions</Text>
        <Text style={styles.tip}>Log more cycles to see predictions</Text>
      </View>
    );
  }

  // Calculate days until next period
  const today = new Date();
  const nextPeriodStart = new Date(predictions.nextPeriodStart);
  const diffTime = nextPeriodStart.getTime() - today.getTime();
  const daysUntilNextPeriod = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Predictions</Text>
      
      <View style={styles.predictionRow}>
        <Text style={styles.label}>Next Period</Text>
        <View style={styles.valueContainer}>
          <Text style={styles.daysCount}>{daysUntilNextPeriod}</Text>
          <Text style={styles.daysLabel}>days</Text>
        </View>
      </View>
      
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>Start Date</Text>
        <Text style={styles.detailValue}>
          {new Date(predictions.nextPeriodStart).toLocaleDateString()}
        </Text>
      </View>
      
      <View style={styles.detailRow}>
        <Text style={styles.detailLabel}>End Date</Text>
        <Text style={styles.detailValue}>
          {new Date(predictions.nextPeriodEnd).toLocaleDateString()}
        </Text>
      </View>
      
      <View style={styles.predictionRow}>
        <Text style={styles.label}>Next Ovulation</Text>
        <Text style={styles.dateValue}>
          {new Date(predictions.nextOvulation).toLocaleDateString()}
        </Text>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.infoText}>
          Based on {predictions.cycleLength}-day cycle and {predictions.periodLength}-day period
        </Text>
      </View>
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
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  predictionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    color: '#333',
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  daysCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4caf50',
  },
  daysLabel: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
  },
  dateValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
    paddingLeft: 16,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
  },
  infoRow: {
    marginTop: 16,
  },
  infoText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  noData: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  tip: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
});

export default PredictionsCard;