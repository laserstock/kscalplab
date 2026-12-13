import Image from "next/image";
import { isSetShot, kitPieces, productImage } from "../content";

const seated = "object-contain object-bottom";

const setLayout = [
  "relative h-[92%] w-[31%]",
  "relative z-10 -mx-[8%] h-[92%] w-[34%]",
  "relative h-[92%] w-[30%]",
] as const;

export function ProductPhoto({
  id,
  alt,
  sizes,
  className,
  contact = true,
}: {
  id: string;
  alt: string;
  sizes: string;
  className?: string;
  contact?: boolean;
}) {
  const set = isSetShot(id);

  return (
    <span className={className}>
      {contact && (
        <span
          aria-hidden
          className={`pointer-events-none absolute bottom-0 left-1/2 z-0 h-2 -translate-x-1/2 translate-y-[35%] rounded-[100%] bg-[rgba(19,38,28,0.35)] blur-[1.5px] ${set ? "w-[70%]" : "w-[42%]"}`}
        />
      )}
      {set ? (
        <span className="absolute inset-0 flex items-end justify-center">
          {kitPieces.map((src, index) => (
            <span key={src} className={setLayout[index]}>
              <Image src={src} alt={index === 0 ? alt : ""} fill sizes={sizes} className={seated} />
            </span>
          ))}
        </span>
      ) : (
        <Image src={productImage(id)} alt={alt} fill sizes={sizes} className={seated} />
      )}
    </span>
  );
}
