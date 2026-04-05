import { motion } from "framer-motion";
import { Flame, Beef, Droplets, Wheat, Sparkles } from "lucide-react";

export interface FoodAnalysis {
  name: string;
  nameAr: string;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  confidence: number;
  servingSize: string;
}

interface NutritionResultProps {
  result: FoodAnalysis;
  imagePreview: string;
}

const macros = [
  { key: "calories", label: "سعرات حرارية", unit: "kcal", icon: Flame, color: "text-secondary" },
  { key: "protein", label: "بروتين", unit: "غ", icon: Beef, color: "text-primary" },
  { key: "fat", label: "دهون", unit: "غ", icon: Droplets, color: "text-yellow-500" },
  { key: "carbs", label: "كربوهيدرات", unit: "غ", icon: Wheat, color: "text-orange-400" },
] as const;

const NutritionResult = ({ result, imagePreview }: NutritionResultProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-sm mx-auto"
    >
      {/* Food Image */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg mb-4">
        <img src={imagePreview} alt={result.name} className="w-full h-48 object-cover" />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-foreground/80 to-transparent p-4">
          <h2 className="text-xl font-bold text-card font-display">{result.nameAr}</h2>
          <p className="text-card/70 text-sm">{result.name}</p>
        </div>
      </div>

      {/* Confidence */}
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="flex items-center gap-2 justify-center mb-4 px-4 py-2 rounded-full bg-accent w-fit mx-auto"
      >
        <Sparkles className="w-4 h-4 text-accent-foreground" />
        <span className="text-sm font-semibold text-accent-foreground">
          دقة التحليل: {Math.round(result.confidence * 100)}%
        </span>
      </motion.div>

      {/* Serving */}
      <p className="text-center text-muted-foreground text-sm mb-4">
        الحصة: {result.servingSize}
      </p>

      {/* Macros Grid */}
      <div className="grid grid-cols-2 gap-3">
        {macros.map((macro, i) => {
          const Icon = macro.icon;
          const value = result[macro.key];
          return (
            <motion.div
              key={macro.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              className="bg-card rounded-2xl p-4 shadow-sm border border-border flex flex-col items-center gap-1"
            >
              <Icon className={`w-6 h-6 ${macro.color}`} />
              <span className="text-2xl font-bold font-display">{value}</span>
              <span className="text-xs text-muted-foreground">{macro.label}</span>
              <span className="text-xs text-muted-foreground">{macro.unit}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default NutritionResult;
