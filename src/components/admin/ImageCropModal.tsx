"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Check, X, ZoomIn } from "lucide-react";

interface ImageCropModalProps {
  file: File;
  aspect?: number;
  onCancel: () => void;
  onCropped: (file: File) => void;
}

async function getCroppedFile(imageSrc: string, cropPixels: Area, fileName: string, mimeType: string): Promise<File> {
  const image = new window.Image();
  image.src = imageSrc;
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
  });

  const canvas = document.createElement("canvas");
  canvas.width = cropPixels.width;
  canvas.height = cropPixels.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not get canvas context");

  ctx.drawImage(
    image,
    cropPixels.x,
    cropPixels.y,
    cropPixels.width,
    cropPixels.height,
    0,
    0,
    cropPixels.width,
    cropPixels.height
  );

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mimeType, 0.92));
  if (!blob) throw new Error("Could not generate cropped image");
  return new File([blob], fileName, { type: mimeType });
}

export default function ImageCropModal({ file, aspect = 1, onCancel, onCropped }: ImageCropModalProps) {
  const imageSrc = useMemo(() => URL.createObjectURL(file), [file]);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => () => URL.revokeObjectURL(imageSrc), [imageSrc]);

  const onCropComplete = useCallback((_area: Area, areaPixels: Area) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleSave = async () => {
    if (!croppedAreaPixels) return;
    setSaving(true);
    try {
      const cropped = await getCroppedFile(imageSrc, croppedAreaPixels, file.name, file.type || "image/jpeg");
      onCropped(cropped);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-black text-brand-950">Adjust Photo</h3>
          <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <div className="relative bg-gray-900" style={{ height: 360 }}>
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            cropShape="rect"
            showGrid
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <div className="px-5 py-4 space-y-4">
          <div className="flex items-center gap-3">
            <ZoomIn size={16} className="text-gray-400 shrink-0" />
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-brand-950"
            />
          </div>
          <p className="text-xs text-gray-400 text-center">Drag to reposition, use the slider to zoom.</p>

          <div className="flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving || !croppedAreaPixels}
              className="flex-1 flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-brand-950 px-6 py-2.5 rounded-xl font-black transition-colors disabled:opacity-60"
            >
              <Check size={16} /> {saving ? "Applying..." : "Apply Crop"}
            </button>
            <button
              onClick={onCancel}
              className="flex items-center gap-2 border border-gray-300 text-gray-600 px-6 py-2.5 rounded-xl font-bold transition-colors hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
