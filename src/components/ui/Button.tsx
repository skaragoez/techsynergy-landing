interface ButtonProps {
  children: React.ReactNode;
  variant?: "blue" | "green" | "white";
  className?: string;
  href?: string;
}

export default function Button({
  children,
  variant = "blue",
  className = "",
  href = "#",
}: ButtonProps) {
  const variants = {
    blue: "bg-[#3171DE] text-white hover:bg-[#2860c2]",
    green: "bg-[#66B066] text-white hover:bg-[#5a9e5a]",
    white: "bg-white text-[#5E5DEF] hover:bg-gray-50",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-[50px] px-[25px] py-[18px] font-medium text-base transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
