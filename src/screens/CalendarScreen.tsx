import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { getCycleData, getSymptomEntries } from '../storage';
import { CycleData, SymptomEntry } from '../types';
import { getCurrentCycleDay } from '../cycleService';

const CalendarScreen = () => {
  const [cycles, setCycles] = useState<CycleData[]>([]);
  const [symptomEntries, setSymptomEntries] = useState<SymptomEntry[]>([]);
  const [markedDates, setMarkedDates] = useState({});

  useEffect(() => {
    loadCalendarData();
  }, []);

  const loadCalendarData = async () => {
    try {
      const cycleData = await getCycleData();
      const symptomData = await getSymptomEntries();
      
      setCycles(cycleData);
      setSymptomEntries(symptomData);
      
      // Process data to mark dates on calendar
      const marked = processCalendarData(cycleData, symptomData);
      setMarkedDates(marked);
    } catch (error) {
      console.error('Error loading calendar data:', error);
    }
  };

  const processCalendarData = (cycles: CycleData[], symptoms: SymptomEntry[]) => {
    const marked: any = {};
    
    // Mark period days
    cycles.forEach(cycle => {
      const startDate = new Date(cycle.startDate);
      const endDate = cycle.endDate ? new Date(cycle.endDate) : startDate;
      
      // Mark each day in the period
      for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        if (!marked[dateStr]) {
          marked[dateStr] = { marked: true, dotColor: '#e91e63' };
        } else {
          marked[dateStr].dotColor = '#e91e63';
        }
      }
      
      // Highlight start date
      const startStr = startDate.toISOString().split('T')[0];
      marked[startStr] = { 
        marked: true, 
        dotColor: '#e91e63',
        startingDay: true,
        color: '#e91e63',
        textColor: 'white'
      };
      
      // Highlight end date
      const endStr = endDate.toISOString().split('T')[0];
      marked[endStr] = { 
        marked: true, 
        dotColor: '#e91e63',
        endingDay: true,
        color: '#e91e63',
        textColor: 'white'
      };
    });
    
    // Mark symptom days
    symptoms.forEach(entry => {
      const dateStr = entry.date;
      if (marked[dateStr]) {
        marked[dateStr].dots = [{ color: '#4caf50' }];
      } else {
        marked[dateStr] = { 
          marked: true, 
          dots: [{ color: '#4caf50' }] 
        };
      }
    });
    
    return marked;
  };

  const onDayPress = (day: any) => {
    console.log('Selected day:', day);
    // Handle day selection
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Calendar</Text>
      <Calendar
        markingType={'period'}
        markedDates={markedDates}
        onDayPress={onDayPress}
        theme={{
          backgroundColor: '#ffffff',
          calendarBackground: '#ffffff',
          textSectionTitleColor: '#b6c1cd',
          selectedDayBackgroundColor: '#00adf5',
          selectedDayTextColor: '#ffffff',
          todayTextColor: '#00adf5',
          dayTextColor: '#2d4150',
          textDisabledColor: '#d9e1e8',
          dotColor: '#00adf5',
          selectedDotColor: '#ffffff',
          arrowColor: '#e91e63',
          disabledArrowColor: '#d9e1e8',
          monthTextColor: '#e91e63',
          indicatorColor: '#e91e63',
          textDayFontFamily: 'monospace',
          textMonthFontFamily: 'monospace',
          textDayHeaderFontFamily: 'monospace',
          textDayFontWeight: '300',
          textMonthFontWeight: 'bold',
          textDayHeaderFontWeight: '300',
          textDayFontSize: 16,
          textMonthFontSize: 16,
          textDayHeaderFontSize: 16
        }}
      />
      
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#e91e63' }]} />
          <Text style={styles.legendText}>Period</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#4caf50' }]} />
          <Text style={styles.legendText}>Symptoms</Text>
        </View>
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
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
    color: '#666',
  },
});

export default CalendarScreen;