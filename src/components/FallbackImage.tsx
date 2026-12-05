"use client";

import { useState } from "react";
import Image from "next/image";

interface FallbackImageProps {
  src: string;
  alt: string;
  className: string;
  unoptimized?: boolean;
}

function ImageWithRetry({ src, alt, className, unoptimized = false }: FallbackImageProps) {
  const [useOriginal, setUseOriginal] = useState(false);
  const showOriginal = unoptimized || useOriginal;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      unoptimized={showOriginal}
      onError={() => {
        if (showOriginal) {
          console.error("Failed to load image:", src);
        } else {
          setUseOriginal(true);
        }
      }}
    />
  );
}

export default function FallbackImage(props: FallbackImageProps) {
  return <ImageWithRetry key={props.src} {...props} />;
}
