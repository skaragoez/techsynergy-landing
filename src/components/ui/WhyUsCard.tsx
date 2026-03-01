interface WhyUsCardProps {
  title: string;
  description: string;
  variant?: "white" | "green" | "blue";
}

export default function WhyUsCard({
  title,
  description,
  variant = "white",
}: WhyUsCardProps) {
  const bgClass =
    variant === "green"
      ? "gradient-card-green text-white"
      : variant === "blue"
        ? "gradient-card-blue text-white"
        : "bg-white text-[#3D3D3D]";

  const descClass =
    variant === "white" ? "text-[#525252]" : "text-white/90";

  return (
    <div
      className={`flex min-w-[280px] flex-col gap-3 rounded-[35.386px] p-8 shadow-[var(--shadow-card)] lg:w-[285px] lg:min-h-[229px] xl:w-[300px] ${bgClass}`}
    >
      <h3 className="text-[22px] font-medium leading-tight">{title}</h3>
      <p className={`text-base leading-relaxed ${descClass}`}>
        {description}
      </p>
    </div>
  );
}
