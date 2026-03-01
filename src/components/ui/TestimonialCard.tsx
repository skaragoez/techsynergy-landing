interface TestimonialCardProps {
  quote: string;
  quoteTitle: string;
  reviewerName: string;
  reviewerTitle: string;
  companyLogo: string;
}

export default function TestimonialCard({
  quote,
  quoteTitle,
  reviewerName,
  reviewerTitle,
  companyLogo,
}: TestimonialCardProps) {
  return (
    <div className="flex min-w-[340px] max-w-[395px] flex-shrink-0 flex-col rounded-[21.655px] border border-[#F0F0F6] bg-white p-8 shadow-[var(--shadow-testimonial)]">
      <div className="mb-4 text-[26px]" aria-label="5 out of 5 stars" role="img">
        {"★★★★★"}
      </div>
      <h4 className="mb-3 font-[family-name:var(--font-dm-sans)] text-[24px] font-bold leading-tight text-[#1E1B39]">
        {quoteTitle}
      </h4>
      <p className="mb-6 flex-1 font-[family-name:var(--font-dm-sans)] text-[17px] leading-relaxed text-[#6E6C83]">
        {quote}
      </p>
      <div className="mb-6 h-px bg-[#F0F0F6]" />
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F7FD] text-xs font-bold text-[#3171DE]">
          {companyLogo}
        </div>
        <div>
          <p className="font-[family-name:var(--font-dm-sans)] text-[20px] font-bold text-[#1E1B39]">
            {reviewerName}
          </p>
          <p className="font-[family-name:var(--font-dm-sans)] text-[14px] text-[#6E6C83]">
            {reviewerTitle}
          </p>
        </div>
      </div>
    </div>
  );
}
