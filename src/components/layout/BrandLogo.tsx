interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 40, className = "" }: BrandMarkProps) {
  return (
    <img
      src="/images/akhiltj-logo.png"
      alt="akhiltj.in — Akhil TJ Museum & Heritage Emblem"
      width={size}
      height={size}
      className={`shrink-0 rounded-full border border-[#d4a853]/60 bg-[#0f3d32] object-cover shadow-xs ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
