interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="flex w-full flex-col gap-4 rounded-[35.386px] bg-white p-8 shadow-[var(--shadow-card)] transition-shadow hover:shadow-lg lg:w-[385px]">
      <div className="flex h-[50px] w-[50px] items-center justify-center text-[#3171DE]">
        {icon}
      </div>
      <h3 className="text-[28px] font-medium leading-tight text-[#3D3D3D]">
        {title}
      </h3>
      <p className="text-base leading-relaxed text-[#525252]">
        {description}
      </p>
    </div>
  );
}
