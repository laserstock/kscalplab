import Image from "next/image";
import { isSetShot, kitPieces, productImage } from "../content";

const grounded =
  "object-contain object-bottom drop-shadow-[0_14px_18px_rgba(19,38,28,0.22)]";

const setLayout = [
  "relative h-[88%] w-[34%]",
  "relative z-10 -mx-[5%] h-full w-[40%]",
  "relative h-[80%] w-[30%]",
] as const;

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
  if (isSetShot(id)) {
    return (
      <span className={className}>
        <span className="absolute inset-0 flex items-end justify-center">
          {kitPieces.map((src, index) => (
            <span key={src} className={setLayout[index]}>
              <Image src={src} alt={index === 0 ? alt : ""} fill sizes={sizes} className={grounded} />
            </span>
          ))}
        </span>
      </span>
    );
  }

  return (
    <span className={className}>
      <Image src={productImage(id)} alt={alt} fill sizes={sizes} className={grounded} />
    </span>
  );
}
