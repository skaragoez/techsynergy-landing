interface SectionHeadingProps {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  children,
  subtitle,
  className = "",
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`${alignClass} ${className}`}>
      <h2 className="text-3xl font-medium leading-tight text-[#3D3D3D] md:text-[40px] md:leading-[60px]">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-[#525252] md:text-xl">{subtitle}</p>
      )}
    </div>
  );
}
