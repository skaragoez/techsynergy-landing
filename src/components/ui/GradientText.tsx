interface GradientTextProps {
  children: React.ReactNode;
  variant?: "blue" | "blue-purple";
}

export default function GradientText({ children, variant = "blue" }: GradientTextProps) {
  const className =
    variant === "blue-purple" ? "gradient-text-blue-purple" : "gradient-text-blue";

  return <span className={className}>{children}</span>;
}
