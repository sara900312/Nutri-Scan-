import { motion } from "framer-motion";
import { ScanSearch } from "lucide-react";

const AnalyzingLoader = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center gap-4 py-12"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-glow"
      >
        <ScanSearch className="w-8 h-8 text-primary" />
      </motion.div>
      <div className="text-center">
        <p className="font-semibold text-foreground font-display">جاري تحليل الصورة...</p>
        <p className="text-sm text-muted-foreground mt-1">الذكاء الاصطناعي يتعرف على طعامك</p>
      </div>
    </motion.div>
  );
};

export default AnalyzingLoader;
