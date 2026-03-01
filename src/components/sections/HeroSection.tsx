import Container from "../ui/Container";
import Button from "../ui/Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-[680px] overflow-hidden lg:min-h-[752px]">
      {/* Background image placeholder */}
      <div className="absolute inset-0">
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(135deg, #e8eef7 0%, #d4dde8 40%, #b8c9db 70%, #9ab5cf 100%)",
          }}
        />
      </div>

      {/* Gradient overlay */}
      <div className="hero-overlay absolute inset-0 z-10" />

      {/* Content */}
      <Container className="relative z-20 flex h-full min-h-[680px] flex-col justify-center py-20 lg:min-h-[752px] lg:py-[135px]">
        <div className="max-w-[490px]">
          <span className="mb-4 inline-block font-[family-name:var(--font-roboto-flex)] text-xl font-semibold uppercase tracking-[2px] text-[#F3BC4C]">
            TECH SERVICES
          </span>
          <h1 className="mb-6 text-4xl font-medium leading-tight text-[#3D3D3D] md:text-5xl lg:text-[64px] lg:leading-[80px]">
            TechSynergy: Innovate, Create, Elevate
          </h1>
          <p className="mb-8 text-lg font-medium text-[#525252] md:text-xl">
            Unlocking Possibilities, One Code at a Time
          </p>
          <Button variant="green" href="#services" className="px-[34px]">
            See projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
