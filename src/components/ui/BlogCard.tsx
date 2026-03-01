interface BlogCardProps {
  image: string;
  title: string;
  description: string;
  author: string;
}

export default function BlogCard({
  image,
  title,
  description,
  author,
}: BlogCardProps) {
  return (
    <div className="flex min-w-[320px] max-w-[535px] flex-shrink-0 flex-col rounded-[30px] bg-white p-8 shadow-[var(--shadow-card)]">
      <div
        className="mb-6 h-[236px] w-full rounded-[15px] bg-cover bg-center"
        style={{ backgroundColor: image }}
        aria-hidden="true"
      />
      <h3 className="mb-3 text-[24px] font-medium leading-tight text-[#3D3D3D]">
        {title}
      </h3>
      <p className="mb-4 text-base leading-relaxed text-[#525252]">
        {description}
      </p>
      <div className="flex items-center gap-2 text-[15px] font-medium text-[#3D3D3D]">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3171DE] text-[10px] text-white">
          A
        </span>
        Author: {author}
      </div>
    </div>
  );
}
