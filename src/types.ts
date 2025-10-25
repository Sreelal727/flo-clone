export interface CycleData {
  id: string;
  startDate: string; // ISO date string
  endDate?: string; // ISO date string
  symptoms: Symptom[];
  flow: FlowLevel;
  notes?: string;
}

export interface Symptom {
  id: string;
  name: string;
  icon?: string;
  color?: string;
}

export interface SymptomEntry {
  date: string; // ISO date string
  symptoms: string[]; // symptom IDs
}

export enum FlowLevel {
  None = 'none',
  Light = 'light',
  Medium = 'medium',
  Heavy = 'heavy',
}

export interface PredictionData {
  nextPeriodStart: string; // ISO date string
  nextPeriodEnd: string; // ISO date string
  nextOvulation: string; // ISO date string
  cycleLength: number; // in days
  periodLength: number; // in days
}

export interface AppSettings {
  cycleLength: number; // default cycle length in days
  periodLength: number; // default period length in days
  lutealPhaseLength: number; // default luteal phase length in days
}