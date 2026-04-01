"use client";

import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { Area } from "react-easy-crop";

interface ImageCropperProps {
  image: string;
  onCropComplete: (croppedImage: string) => void;
  onCancel: () => void;
}

export default function ImageCropper({ image, onCropComplete, onCancel }: ImageCropperProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  const onCropChange = (location: { x: number; y: number }) => {
    setCrop(location);
  };

  const onCropAreaComplete = useCallback((_croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const createCroppedImage = useCallback(async () => {
    if (!croppedAreaPixels) return;

    const img = new Image();
    img.src = image;
    
    await new Promise((resolve) => {
      img.onload = resolve;
    });

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = croppedAreaPixels.width;
    canvas.height = croppedAreaPixels.height;

    ctx.drawImage(
      img,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      croppedAreaPixels.width,
      croppedAreaPixels.height
    );

    canvas.toBlob((blob) => {
      if (!blob) return;
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => {
        onCropComplete(reader.result as string);
      };
    }, "image/jpeg", 0.95);
  }, [croppedAreaPixels, image, onCropComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="border-b border-black/[0.06] px-6 py-4">
          <h3 className="text-lg font-semibold text-black/85">Kadruj zdjęcie</h3>
          <p className="text-xs text-black/50 mt-1">
            Przeciągnij i powiększ, aby dostosować zdjęcie
          </p>
        </div>

        {/* Cropper */}
        <div className="relative h-[400px] bg-black/[0.02]">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={1}
            onCropChange={onCropChange}
            onCropComplete={onCropAreaComplete}
            onZoomChange={setZoom}
            cropShape="rect"
            showGrid={true}
          />
        </div>

        {/* Zoom slider */}
        <div className="border-t border-black/[0.06] px-6 py-4">
          <label className="block text-xs font-medium text-black/60 mb-2">
            Powiększenie
          </label>
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-full h-2 bg-black/[0.06] rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black/80 [&::-webkit-slider-thumb]:cursor-pointer"
          />
        </div>

        {/* Actions */}
        <div className="border-t border-black/[0.06] px-6 py-4 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg border border-black/[0.06] bg-white px-4 py-2 text-sm font-medium text-black/70 hover:bg-black/[0.02] transition-colors"
          >
            Anuluj
          </button>
          <button
            onClick={createCroppedImage}
            className="rounded-lg bg-black/90 px-4 py-2 text-sm font-semibold text-white hover:bg-black transition-colors"
          >
            Gotowe
          </button>
        </div>
      </div>
    </div>
  );
}
