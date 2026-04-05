import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UtensilsCrossed, Plus, Home } from "lucide-react";
import ImageUploader from "@/components/ImageUploader";
import NutritionResult from "@/components/NutritionResult";
import type { FoodAnalysis } from "@/components/NutritionResult";
import AnalyzingLoader from "@/components/AnalyzingLoader";
import MealHistory, { type MealEntry } from "@/components/MealHistory";
import { analyzeFoodImage } from "@/lib/analyzeFood";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<FoodAnalysis | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [meals, setMeals] = useState<MealEntry[]>(() => {
    try {
      const saved = localStorage.getItem("meal-history");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const saveMeals = (newMeals: MealEntry[]) => {
    setMeals(newMeals);
    localStorage.setItem("meal-history", JSON.stringify(newMeals));
  };

  const handleImageSelected = useCallback(async (file: File, preview: string) => {
    setImagePreview(preview);
    setResult(null);
    setIsAnalyzing(true);

    try {
      const analysis = await analyzeFoodImage(file);
      setResult(analysis);

      const entry: MealEntry = {
        id: crypto.randomUUID(),
        analysis,
        imagePreview: preview,
        timestamp: Date.now(),
      };
      saveMeals([entry, ...meals]);
    } catch (err: any) {
      console.error("Analysis failed:", err);
      toast({
        title: "فشل التحليل",
        description: err?.message || "حدث خطأ أثناء تحليل الصورة، حاول مرة أخرى",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  }, [meals]);

  const handleReset = () => {
    setResult(null);
    setImagePreview(null);
  };

  const handleDeleteMeal = (id: string) => {
    saveMeals(meals.filter((m) => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-lg bg-background/80 border-b border-border">
        <div className="flex items-center justify-center gap-3 py-4 px-4">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-bold font-display">تحليل الطعام الذكي</h1>
        </div>
      </header>

      <main className="px-4 py-6 pb-24 max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {!result && !isAnalyzing && (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Hero */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-accent flex items-center justify-center"
                >
                  <span className="text-4xl">🍽️</span>
                </motion.div>
                <h2 className="text-2xl font-bold font-display mb-2">
                  صوّر طعامك واعرف سعراته
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  التقط صورة أو ارفع واحدة من المعرض، وسيقوم الذكاء الاصطناعي
                  بتحليل الطعام وحساب القيم الغذائية تلقائياً
                </p>
              </div>

              <ImageUploader onImageSelected={handleImageSelected} isAnalyzing={isAnalyzing} />
            </motion.div>
          )}

          {isAnalyzing && (
            <motion.div key="loading" exit={{ opacity: 0 }}>
              {imagePreview && (
                <div className="rounded-3xl overflow-hidden shadow-lg mb-6">
                  <img src={imagePreview} alt="Uploaded food" className="w-full h-48 object-cover" />
                </div>
              )}
              <AnalyzingLoader />
            </motion.div>
          )}

          {result && imagePreview && !isAnalyzing && (
            <motion.div key="result">
              <NutritionResult result={result} imagePreview={imagePreview} />

              <div className="flex gap-3 mt-6 max-w-sm mx-auto">
                <button
                  onClick={handleReset}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold transition-all active:scale-95 shadow-md"
                >
                  <Home className="w-5 h-5" />
                  الواجهة الرئيسية
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-muted text-foreground font-semibold transition-all active:scale-95"
                >
                  <Plus className="w-5 h-5" />
                  تحليل جديد
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Meal History */}
        {!isAnalyzing && (
          <MealHistory meals={meals} onDelete={handleDeleteMeal} />
        )}
      </main>
    </div>
  );
};

export default Index;
