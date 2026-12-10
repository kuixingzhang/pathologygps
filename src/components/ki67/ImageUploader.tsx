"use client";

import { useState } from "react";

interface ImageUploaderProps {
  onImageLoaded: (image: HTMLImageElement) => void;
}

export default function ImageUploader({ onImageLoaded }: ImageUploaderProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    const image = new Image();

    image.onload = () => {
      onImageLoaded(image);
    };

    image.src = url;
  }

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {previewUrl && <p>Image loaded locally.</p>}
    </div>
  );
}
