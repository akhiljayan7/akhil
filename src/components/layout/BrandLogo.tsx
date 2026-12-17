interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 40, className = "" }: BrandMarkProps) {
  return (
    <img
      src="/icon.svg?v=2"
      alt="Akhil T J, home"
      width={size}
      height={size}
      className={`shrink-0 rounded-[25%] shadow-xs ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
