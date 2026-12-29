import { useState, type ReactNode } from "react";

interface ProjectImageProps {
  src: string;
  title: string;
  loading: "lazy" | "eager";
  children: ReactNode;
}

export function ProjectImage({ src, title, loading, children }: ProjectImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  if (!src || src === failedSrc) return <>{children}</>;

  return (
    <img
      src={src}
      alt={title}
      loading={loading}
      className="card-image h-full w-full object-contain"
      onError={() => setFailedSrc(src)}
    />
  );
}
