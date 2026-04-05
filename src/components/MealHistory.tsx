import { motion } from "framer-motion";
import { History, Trash2, Flame } from "lucide-react";
import type { FoodAnalysis } from "./NutritionResult";

export interface MealEntry {
  id: string;
  analysis: FoodAnalysis;
  imagePreview: string;
  timestamp: number;
}

interface MealHistoryProps {
  meals: MealEntry[];
  onDelete: (id: string) => void;
}

const MealHistory = ({ meals, onDelete }: MealHistoryProps) => {
  const totalCalories = meals.reduce((sum, m) => sum + m.analysis.calories, 0);

  if (meals.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-sm mx-auto mt-6"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          <h3 className="font-bold font-display">سجل اليوم</h3>
        </div>
        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-secondary/10">
          <Flame className="w-4 h-4 text-secondary" />
          <span className="text-sm font-bold text-secondary">{totalCalories} kcal</span>
        </div>
      </div>

      <div className="space-y-2">
        {meals.map((meal, i) => (
          <motion.div
            key={meal.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 bg-card rounded-xl p-3 border border-border shadow-sm"
          >
            <img
              src={meal.imagePreview}
              alt={meal.analysis.nameAr}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{meal.analysis.nameAr}</p>
              <p className="text-xs text-muted-foreground">
                {meal.analysis.calories} سعرة · {meal.analysis.protein}غ بروتين
              </p>
            </div>
            <button
              onClick={() => onDelete(meal.id)}
              className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default MealHistory;
