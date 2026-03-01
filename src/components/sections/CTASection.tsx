import Container from "../ui/Container";
import Button from "../ui/Button";

export default function CTASection() {
  return (
    <section id="contact" className="py-16 lg:py-20">
      <Container>
        <div className="gradient-cta flex flex-col items-center justify-center rounded-[35.386px] px-8 py-20 text-center opacity-[0.8] lg:px-20 lg:py-28">
          <h2 className="mb-10 max-w-3xl text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-[48px] lg:leading-[68px]">
            Ready to Transform Your Vision into Reality? Let&apos;s Get Started!
          </h2>
          <Button variant="white" href="#contact">
            Schedule a Call
          </Button>
        </div>
      </Container>
    </section>
  );
}
