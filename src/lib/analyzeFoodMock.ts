import type { FoodAnalysis } from "@/components/NutritionResult";

// Mock food database - will be replaced with real AI analysis via edge function
const foodDatabase: FoodAnalysis[] = [
  { name: "Chicken Shawarma", nameAr: "شاورما دجاج", calories: 520, protein: 32, fat: 28, carbs: 38, confidence: 0.92, servingSize: "حصة واحدة (250غ)" },
  { name: "Falafel", nameAr: "فلافل", calories: 340, protein: 13, fat: 18, carbs: 35, confidence: 0.88, servingSize: "5 حبات" },
  { name: "Hummus", nameAr: "حمص", calories: 180, protein: 8, fat: 10, carbs: 18, confidence: 0.95, servingSize: "كوب (200غ)" },
  { name: "Kabsa", nameAr: "كبسة", calories: 650, protein: 38, fat: 22, carbs: 72, confidence: 0.85, servingSize: "طبق (400غ)" },
  { name: "Grilled Chicken", nameAr: "دجاج مشوي", calories: 280, protein: 42, fat: 12, carbs: 0, confidence: 0.91, servingSize: "صدر دجاج (200غ)" },
  { name: "Rice", nameAr: "أرز أبيض", calories: 210, protein: 4, fat: 1, carbs: 46, confidence: 0.94, servingSize: "كوب (180غ)" },
  { name: "Mixed Salad", nameAr: "سلطة مشكلة", calories: 85, protein: 3, fat: 5, carbs: 8, confidence: 0.87, servingSize: "طبق (200غ)" },
  { name: "Mansaf", nameAr: "منسف", calories: 720, protein: 35, fat: 32, carbs: 68, confidence: 0.82, servingSize: "طبق (450غ)" },
];

export async function analyzeFoodImage(_file: File): Promise<FoodAnalysis> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2500));
  
  // Return random food for demo
  const randomFood = foodDatabase[Math.floor(Math.random() * foodDatabase.length)];
  return { ...randomFood, confidence: 0.8 + Math.random() * 0.18 };
}
