import Image from "next/image";
import { productImage } from "../content";

export function ProductPhoto({
  id,
  alt,
  sizes,
  className,
}: {
  id: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <span className={className}>
      <Image
        src={productImage(id)}
        alt={alt}
        fill
        sizes={sizes}
        className="object-contain object-bottom mix-blend-multiply"
        style={{
          maskImage: "radial-gradient(ellipse 68% 74% at 50% 58%, #000 36%, transparent 74%)",
          WebkitMaskImage: "radial-gradient(ellipse 68% 74% at 50% 58%, #000 36%, transparent 74%)",
        }}
      />
    </span>
  );
}
