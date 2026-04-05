import { Camera, Upload, Image as ImageIcon } from "lucide-react";
import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface ImageUploaderProps {
  onImageSelected: (file: File, preview: string) => void;
  isAnalyzing: boolean;
}

const ImageUploader = ({ onImageSelected, isAnalyzing }: ImageUploaderProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageSelected(file, e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex flex-col items-center gap-4"
    >
      <div className="flex gap-3 w-full max-w-xs">
        <button
          onClick={() => cameraInputRef.current?.click()}
          disabled={isAnalyzing}
          className="flex-1 flex flex-col items-center gap-2 py-6 rounded-2xl bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-50"
        >
          <Camera className="w-8 h-8" />
          <span className="text-sm font-semibold">الكاميرا</span>
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isAnalyzing}
          className="flex-1 flex flex-col items-center gap-2 py-6 rounded-2xl bg-secondary text-secondary-foreground shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-50"
        >
          <Upload className="w-8 h-8" />
          <span className="text-sm font-semibold">المعرض</span>
        </button>
      </div>

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </motion.div>
  );
};

export default ImageUploader;
