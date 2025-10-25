import { CycleData, PredictionData, AppSettings } from './types';

/**
 * Calculate average cycle length from historical data
 */
export const calculateAverageCycleLength = (cycles: CycleData[]): number => {
  if (cycles.length < 2) return 28; // Default if not enough data
  
  const sortedCycles = [...cycles].sort((a, b) => 
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
  
  let totalDays = 0;
  for (let i = 1; i < sortedCycles.length; i++) {
    const prevCycleStart = new Date(sortedCycles[i - 1].startDate);
    const currentCycleStart = new Date(sortedCycles[i].startDate);
    const diffDays = Math.round(
      (currentCycleStart.getTime() - prevCycleStart.getTime()) / (1000 * 60 * 60 * 24)
    );
    totalDays += diffDays;
  }
  
  return Math.round(totalDays / (sortedCycles.length - 1));
};

/**
 * Calculate average period length from historical data
 */
export const calculateAveragePeriodLength = (cycles: CycleData[]): number => {
  if (cycles.length === 0) return 5; // Default if no data
  
  let totalDays = 0;
  let countedCycles = 0;
  
  for (const cycle of cycles) {
    if (cycle.endDate) {
      const start = new Date(cycle.startDate);
      const end = new Date(cycle.endDate);
      const diffDays = Math.round(
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
      ) + 1; // +1 to include start day
      
      totalDays += diffDays;
      countedCycles++;
    }
  }
  
  return countedCycles > 0 ? Math.round(totalDays / countedCycles) : 5;
};

/**
 * Predict next cycle based on historical data and settings
 */
export const predictNextCycle = (
  cycles: CycleData[], 
  settings: AppSettings
): PredictionData => {
  const avgCycleLength = calculateAverageCycleLength(cycles);
  const avgPeriodLength = calculateAveragePeriodLength(cycles);
  
  // Use calculated averages or fall back to settings
  const cycleLength = cycles.length >= 2 ? avgCycleLength : settings.cycleLength;
  const periodLength = cycles.length > 0 ? avgPeriodLength : settings.periodLength;
  
  // Find the most recent cycle
  const sortedCycles = [...cycles].sort((a, b) => 
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
  
  let lastCycleStart: Date;
  if (sortedCycles.length > 0) {
    lastCycleStart = new Date(sortedCycles[0].startDate);
  } else {
    // If no cycles recorded, use today as reference
    lastCycleStart = new Date();
  }
  
  // Calculate next period start (last cycle start + cycle length)
  const nextPeriodStart = new Date(lastCycleStart);
  nextPeriodStart.setDate(nextPeriodStart.getDate() + cycleLength);
  
  // Calculate next period end
  const nextPeriodEnd = new Date(nextPeriodStart);
  nextPeriodEnd.setDate(nextPeriodEnd.getDate() + periodLength - 1);
  
  // Calculate ovulation date (approximately mid-cycle)
  const nextOvulation = new Date(nextPeriodStart);
  nextOvulation.setDate(nextOvulation.getDate() - settings.lutealPhaseLength);
  
  return {
    nextPeriodStart: nextPeriodStart.toISOString(),
    nextPeriodEnd: nextPeriodEnd.toISOString(),
    nextOvulation: nextOvulation.toISOString(),
    cycleLength,
    periodLength,
  };
};

/**
 * Get current cycle day for a given date
 */
export const getCurrentCycleDay = (
  date: Date,
  cycles: CycleData[]
): { cycleDay: number | null; currentCycle: CycleData | null } => {
  // Sort cycles by start date
  const sortedCycles = [...cycles].sort((a, b) => 
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
  
  // Find the current cycle (cycle that includes the given date)
  for (let i = sortedCycles.length - 1; i >= 0; i--) {
    const cycle = sortedCycles[i];
    const cycleStart = new Date(cycle.startDate);
    
    // If cycle has ended, check if date is within this cycle
    if (cycle.endDate) {
      const cycleEnd = new Date(cycle.endDate);
      if (date >= cycleStart && date <= cycleEnd) {
        const diffDays = Math.round(
          (date.getTime() - cycleStart.getTime()) / (1000 * 60 * 60 * 24)
        );
        return { cycleDay: diffDays + 1, currentCycle: cycle };
      }
    } 
    // If cycle hasn't ended, check if date is after cycle start
    else if (date >= cycleStart) {
      const diffDays = Math.round(
        (date.getTime() - cycleStart.getTime()) / (1000 * 60 * 60 * 24)
      );
      return { cycleDay: diffDays + 1, currentCycle: cycle };
    }
  }
  
  // Date is before any recorded cycle
  return { cycleDay: null, currentCycle: null };
};