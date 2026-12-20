import Image, { type ImageProps } from "next/image";

type OptimizedImageProps = Omit<ImageProps, "src"> & { src: string; width?: number; height?: number };

export function OptimizedImage({ src, width = 900, height = 900, alt, ...props }: OptimizedImageProps) {
  return <Image src={src} width={width} height={height} alt={alt} sizes={props.sizes ?? "(max-width: 760px) 50vw, (max-width: 1200px) 33vw, 25vw"} {...props} />;
}
