import { useCallback, useState, type ReactNode } from "react";

interface ProjectImageProps {
  src: string;
  title: string;
  loading: "lazy" | "eager";
  children: ReactNode;
}

export function ProjectImage({ src, title, loading, children }: ProjectImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const checkInitialLoad = useCallback(
    (image: HTMLImageElement | null) => {
      // A prerendered image can fail before React attaches the error handler.
      if (image?.complete && image.naturalWidth === 0) setFailedSrc(src);
    },
    [src],
  );
  if (!src || src === failedSrc) return <>{children}</>;

  return (
    <img
      ref={checkInitialLoad}
      src={src}
      alt={title}
      loading={loading}
      className="card-image h-full w-full object-contain"
      onError={() => setFailedSrc(src)}
    />
  );
}
