import { useState } from "react";
import { ProductImage } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: ProductImage[];
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<ProductImage>(images[0]);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-secondary/20 border">
        <img
          src={selectedImage.url}
          alt={selectedImage.alt}
          className="h-full w-full object-cover object-center transition-all duration-500 hover:scale-105"
        />
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((image) => (
          <button
            key={image.id}
            onClick={() => setSelectedImage(image)}
            className={cn(
              "relative aspect-square overflow-hidden rounded-lg border bg-secondary/20 transition-all",
              selectedImage.id === image.id
                ? "ring-2 ring-primary ring-offset-2"
                : "hover:opacity-75"
            )}
          >
            <img
              src={image.url}
              alt={image.alt}
              className="h-full w-full object-cover object-center"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
