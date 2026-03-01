import Container from "../ui/Container";
import ServiceCard from "../ui/ServiceCard";

const services = [
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M10 12l-2 2 2 2M14 12l2 2-2 2" />
      </svg>
    ),
    title: "Custom Software Development",
    description:
      "We build tailored software solutions that align with your unique business needs and drive digital transformation.",
  },
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
    title: "QA and Testing",
    description:
      "Comprehensive quality assurance and testing services to ensure your software performs flawlessly across all scenarios.",
  },
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    title: "AI and Data Science",
    description:
      "Leverage the power of artificial intelligence and data science to unlock insights and automate intelligent decision-making.",
  },
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
    title: "UX/UI Design",
    description:
      "Create beautiful, intuitive user experiences with our expert design team that puts your users at the center of every decision.",
  },
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
    title: "Mobile App Development",
    description:
      "Build powerful, native and cross-platform mobile applications that engage users and deliver seamless experiences on any device.",
  },
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    title: "Platform and Infrastructure",
    description:
      "Scalable, secure infrastructure solutions that form the backbone of your digital operations and support future growth.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 lg:py-20">
      <Container>
        <div className="mb-12 flex items-start gap-4">
          {/* Decorative blob */}
          <div className="hidden lg:block">
            <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 0L24 8L32 4L28 12L36 16L28 20L32 28L24 24L20 32L16 24L8 28L12 20L4 16L12 12L8 4L16 8L20 0Z"
                fill="#66B066"
                opacity="0.6"
              />
            </svg>
          </div>
          <h2 className="max-w-3xl text-3xl font-medium leading-tight text-[#3D3D3D] md:text-[40px] md:leading-[60px]">
            Empowering Your Digital Vision: Our Comprehensive Tech Services.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[52px]">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
