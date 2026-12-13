import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function PhotoFrame({ src, alt, sizes, priority, className = "" }: Props) {
  return (
    <div className={`photo ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={85} style={{ objectFit: "cover" }} />
    </div>
  );
}
