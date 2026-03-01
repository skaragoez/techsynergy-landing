interface ArrowButtonProps {
  direction: "left" | "right";
  onClick?: () => void;
}

export default function ArrowButton({ direction, onClick }: ArrowButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex h-[65px] w-[65px] items-center justify-center rounded-full bg-[#F7F7FD] transition-colors hover:bg-[#EDEDF8]"
      aria-label={`Scroll ${direction}`}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#3D3D3D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={direction === "left" ? "rotate-180" : ""}
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </button>
  );
}
