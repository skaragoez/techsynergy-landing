import Container from "../ui/Container";
import Button from "../ui/Button";

const logos = [
  { name: "Samsung", width: "120px" },
  { name: "Microsoft", width: "130px" },
  { name: "Google", width: "100px" },
  { name: "Slack", width: "100px" },
  { name: "LG", width: "60px" },
  { name: "Sony", width: "80px" },
];

export default function TechnologiesSection() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="relative rounded-[35.386px] bg-[#F7F7FD] px-8 py-16 text-center lg:px-16 lg:py-20">
          {/* Decorative blob */}
          <div className="absolute left-6 top-6 hidden lg:block">
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 0L24 8L32 4L28 12L36 16L28 20L32 28L24 24L20 32L16 24L8 28L12 20L4 16L12 12L8 4L16 8L20 0Z"
                fill="#F3BC4C"
                opacity="0.5"
                transform="rotate(15 20 20)"
              />
            </svg>
          </div>

          <h2 className="mb-4 text-3xl font-medium text-[#3D3D3D] md:text-[40px]">
            Trusted by Leading Organizations
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-lg font-medium text-[#525252] md:text-xl">
            Our 4,000+ team has expertise in almost every programming language.
          </p>

          {/* Logo strip */}
          <div className="mb-12 flex flex-wrap items-center justify-center gap-10 lg:gap-16">
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center opacity-50 grayscale transition-all hover:opacity-100 hover:grayscale-0"
                style={{ width: logo.width }}
              >
                <span className="text-xl font-bold text-[#3D3D3D]">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>

          <Button variant="blue" href="#services">
            Our full repertoire
          </Button>
        </div>
      </Container>
    </section>
  );
}
