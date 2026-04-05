"use client";

import { useState, useCallback, useRef } from "react";
import { Upload, X, ImagePlus } from "lucide-react";

interface ImageUploadProps {
  maxImages?: number;
  onImagesChange: (files: File[]) => void;
}

export default function ImageUpload({
  maxImages = 10,
  onImagesChange,
}: ImageUploadProps) {
  const [previews, setPreviews] = useState<{ file: File; url: string }[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addImages = useCallback(
    (files: FileList | File[]) => {
      const newFiles = Array.from(files).filter((f) =>
        f.type.startsWith("image/")
      );
      const remaining = maxImages - previews.length;
      const toAdd = newFiles.slice(0, remaining);

      const newPreviews = toAdd.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      }));

      const updated = [...previews, ...newPreviews];
      setPreviews(updated);
      onImagesChange(updated.map((p) => p.file));
    },
    [previews, maxImages, onImagesChange]
  );

  const removeImage = (index: number) => {
    const updated = previews.filter((_, i) => i !== index);
    URL.revokeObjectURL(previews[index].url);
    setPreviews(updated);
    onImagesChange(updated.map((p) => p.file));
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files) {
        addImages(e.dataTransfer.files);
      }
    },
    [addImages]
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-semibold text-gray-700">
          상품 이미지
        </label>
        <span className="text-xs text-gray-500">
          {previews.length}/{maxImages}
        </span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
          isDragging
            ? "border-primary bg-primary/5"
            : "border-gray-300 hover:border-gray-400"
        } ${previews.length >= maxImages ? "opacity-50 pointer-events-none" : "cursor-pointer"}`}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && addImages(e.target.files)}
        />
        <Upload className="mx-auto mb-2 text-gray-400" size={32} />
        <p className="text-sm text-gray-600 font-medium">
          이미지를 드래그하거나 클릭하여 업로드
        </p>
        <p className="text-xs text-gray-400 mt-1">
          JPG, PNG, WEBP (최대 {maxImages}장)
        </p>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-5 gap-3">
          {previews.map((p, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group"
            >
              <img
                src={p.url}
                alt={`업로드 ${i + 1}`}
                className="w-full h-full object-cover"
              />
              {i === 0 && (
                <div className="absolute bottom-0 left-0 right-0 bg-primary/80 text-white text-[10px] font-semibold text-center py-0.5">
                  대표 이미지
                </div>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(i);
                }}
                className="absolute top-1 right-1 w-6 h-6 bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {previews.length < maxImages && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-colors"
            >
              <ImagePlus size={24} />
              <span className="text-[10px] mt-1">추가</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
