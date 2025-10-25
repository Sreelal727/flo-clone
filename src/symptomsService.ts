import { Symptom } from './types';

// Predefined list of common menstrual cycle symptoms
export const predefinedSymptoms: Symptom[] = [
  // Physical symptoms
  { id: 'cramps', name: 'Cramps', icon: 'stomach', color: '#FF6B6B' },
  { id: 'headache', name: 'Headache', icon: 'head', color: '#4ECDC4' },
  { id: 'back_pain', name: 'Back Pain', icon: 'back', color: '#45B7D1' },
  { id: 'bloating', name: 'Bloating', icon: 'bubble', color: '#96CEB4' },
  { id: 'breast_tenderness', name: 'Breast Tenderness', icon: 'heart', color: '#FFEAA7' },
  { id: 'acne', name: 'Acne', icon: 'star', color: '#DDA0DD' },
  { id: 'nausea', name: 'Nausea', icon: 'cloud', color: '#98D8C8' },
  { id: 'fatigue', name: 'Fatigue', icon: 'moon', color: '#8A8A8A' },
  
  // Emotional symptoms
  { id: 'mood_swings', name: 'Mood Swings', icon: 'heart-half', color: '#FF8CC8' },
  { id: 'irritability', name: 'Irritability', icon: 'fire', color: '#FF6B35' },
  { id: 'anxiety', name: 'Anxiety', icon: 'alert', color: '#F7DC6F' },
  { id: 'depression', name: 'Depression', icon: 'cloud-drizzle', color: '#7FB3D3' },
  { id: 'insomnia', name: 'Insomnia', icon: 'moon', color: '#2C3E50' },
  
  // Other symptoms
  { id: 'food_cravings', name: 'Food Cravings', icon: 'apple', color: '#E67E22' },
  { id: 'increased_appetite', name: 'Increased Appetite', icon: 'utensils', color: '#D35400' },
  { id: 'diarrhea', name: 'Diarrhea', icon: 'wind', color: '#1ABC9C' },
  { id: 'constipation', name: 'Constipation', icon: 'activity', color: '#3498DB' },
  { id: 'dizziness', name: 'Dizziness', icon: 'compass', color: '#9B59B6' },
  
  // Energy levels
  { id: 'high_energy', name: 'High Energy', icon: 'zap', color: '#2ECC71' },
  { id: 'low_energy', name: 'Low Energy', icon: 'battery', color: '#E74C3C' },
  
  // Libido
  { id: 'high_libido', name: 'High Libido', icon: 'heart', color: '#E91E63' },
  { id: 'low_libido', name: 'Low Libido', icon: 'heart-off', color: '#9E9E9E' },
  
  // Ovulation signs
  { id: 'ovulation_pain', name: 'Ovulation Pain', icon: 'sun', color: '#FFC107' },
  { id: 'cervical_mucus', name: 'Cervical Mucus', icon: 'droplet', color: '#03A9F4' },
];

export const getSymptomById = (id: string): Symptom | undefined => {
  return predefinedSymptoms.find(symptom => symptom.id === id);
};

export const getSymptomsByIds = (ids: string[]): Symptom[] => {
  return predefinedSymptoms.filter(symptom => ids.includes(symptom.id));
};