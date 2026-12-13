import Image from "next/image";
import { isSetShot, kitPieces, productImage } from "../content";

const seated = "object-contain object-bottom";
const ground =
  "pointer-events-none absolute bottom-0 left-1/2 h-3 w-20 -translate-x-1/2 rounded-full bg-[#13261C]/35 blur-[4px]";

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
  if (isSetShot(id)) {
    return (
      <span className={className}>
        <span className="absolute inset-0 flex items-end justify-center">
          {kitPieces.map((src, index) => (
            <span key={src} className={setLayout[index]}>
              {contact && <span aria-hidden className={ground} />}
              <Image
                src={src}
                alt={index === 0 ? alt : ""}
                fill
                sizes={sizes}
                className={index === 0 && contact ? `${seated} translate-y-[6.5%]` : seated}
              />
            </span>
          ))}
        </span>
      </span>
    );
  }

  const analyzer = id === "analyzer" && contact;

  return (
    <span className={className}>
      {contact && <span aria-hidden className={ground} />}
      <Image
        src={productImage(id)}
        alt={alt}
        fill
        sizes={sizes}
        className={analyzer ? `${seated} translate-y-[9%]` : seated}
      />
    </span>
  );
}
