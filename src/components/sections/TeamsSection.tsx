import Container from "../ui/Container";
import GradientText from "../ui/GradientText";

const teams = [
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#3171DE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Front-end",
    description:
      "Our frontend developers create stunning, responsive user interfaces that deliver exceptional digital experiences across all platforms.",
  },
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#3171DE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M8 6h8M8 10h8M8 14h4" />
      </svg>
    ),
    title: "Back-end",
    description:
      "Our backend engineers build robust, scalable server architectures that power your applications with reliability and performance.",
  },
  {
    icon: (
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#3171DE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
        <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
      </svg>
    ),
    title: "Data Analysts",
    description:
      "Our data team transforms raw information into actionable insights, helping you make data-driven decisions that propel growth.",
  },
];

export default function TeamsSection() {
  return (
    <section id="about" className="py-16 lg:py-20">
      <Container>
        <h2 className="mb-12 text-center text-2xl font-medium text-[#3D3D3D] md:text-[32px] md:leading-tight">
          We have multidisciplinary teams to meet any{" "}
          <GradientText variant="blue-purple">challenge.</GradientText>
        </h2>
        <div className="rounded-[35.386px] bg-white p-8 shadow-[var(--shadow-card)] lg:p-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-[105px]">
            {teams.map((team) => (
              <div key={team.title} className="flex flex-col items-start gap-4">
                <div className="text-[#3171DE]">{team.icon}</div>
                <h3 className="text-2xl font-medium text-[#3D3D3D]">
                  {team.title}
                </h3>
                <p className="text-base leading-relaxed text-[#525252]">
                  {team.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
