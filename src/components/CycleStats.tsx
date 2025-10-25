import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CycleData } from '../types';

interface CycleStatsProps {
  cycles: CycleData[];
}

const CycleStats: React.FC<CycleStatsProps> = ({ cycles }) => {
  // Calculate statistics
  const totalCycles = cycles.length;
  
  // Find current cycle
  const sortedCycles = [...cycles].sort((a, b) => 
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
  
  const currentCycle = sortedCycles[0];
  
  // Calculate average cycle length
  let avgCycleLength = 28; // Default
  if (cycles.length >= 2) {
    let totalDays = 0;
    for (let i = 1; i < sortedCycles.length; i++) {
      const prevCycleStart = new Date(sortedCycles[i - 1].startDate);
      const currentCycleStart = new Date(sortedCycles[i].startDate);
      const diffDays = Math.round(
        (currentCycleStart.getTime() - prevCycleStart.getTime()) / (1000 * 60 * 60 * 24)
      );
      totalDays += diffDays;
    }
    avgCycleLength = Math.round(totalDays / (sortedCycles.length - 1));
  }
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cycle Statistics</Text>
      
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{totalCycles}</Text>
          <Text style={styles.statLabel}>Total Cycles</Text>
        </View>
        
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{avgCycleLength}</Text>
          <Text style={styles.statLabel}>Avg. Cycle (days)</Text>
        </View>
        
        {currentCycle && (
          <View style={styles.statBox}>
            <Text style={styles.statValue}>
              {currentCycle.flow.charAt(0).toUpperCase() + currentCycle.flow.slice(1)}
            </Text>
            <Text style={styles.statLabel}>Current Flow</Text>
          </View>
        )}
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
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e91e63',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
});

export default CycleStats;