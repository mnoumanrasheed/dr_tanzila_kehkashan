import Image, { type ImageProps } from "next/image";
import { blur } from "@/data/blur";

/** A photo that fills its box and shows a soft preview until it has loaded. */
export function Photo({ src, alt = "", sizes = "100vw", ...rest }: Omit<ImageProps, "src" | "alt"> & { src: string; alt?: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" blurDataURL={blur[src]} {...rest} />;
}
