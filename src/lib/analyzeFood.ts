import { supabase } from "@/integrations/supabase/client";
import type { FoodAnalysis } from "@/components/NutritionResult";

export async function analyzeFoodImage(file: File): Promise<FoodAnalysis> {
  // Convert file to base64
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const { data, error } = await supabase.functions.invoke("analyze-food", {
    body: { imageBase64: base64 },
  });

  if (error) {
    console.error("Edge function error:", error);
    throw new Error(error.message || "فشل في تحليل الصورة");
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  return data as FoodAnalysis;
}
