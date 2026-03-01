import Container from "../ui/Container";
import Button from "../ui/Button";

const crew = [
  { role: "Software Developers", color: "#3171DE" },
  { role: "QA Engineers", color: "#66B066" },
  { role: "UX Designers", color: "#F3BC4C" },
  { role: "Data Scientists", color: "#704AF2" },
  { role: "Project Managers", color: "#4AC0F2" },
];

export default function CrewSection() {
  return (
    <section className="py-16 lg:py-20">
      <Container className="text-center">
        {/* Decorative blobs */}
        <div className="relative">
          <div className="absolute -left-4 top-1/2 hidden -translate-y-1/2 lg:block">
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 0L24 8L32 4L28 12L36 16L28 20L32 28L24 24L20 32L16 24L8 28L12 20L4 16L12 12L8 4L16 8L20 0Z"
                fill="#66B066"
                opacity="0.4"
              />
            </svg>
          </div>
          <div className="absolute -right-4 top-1/3 hidden lg:block">
            <svg aria-hidden="true" width="25" height="25" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 0L24 8L32 4L28 12L36 16L28 20L32 28L24 24L20 32L16 24L8 28L12 20L4 16L12 12L8 4L16 8L20 0Z"
                fill="#F3BC4C"
                opacity="0.4"
              />
            </svg>
          </div>

          {/* Crew circles */}
          <div className="mb-8 flex flex-wrap items-center justify-center">
            {crew.map((member, i) => (
              <div
                key={member.role}
                className="flex flex-col items-center"
                style={{ marginLeft: i > 0 ? "-30px" : "0" }}
              >
                <div
                  className="flex h-[140px] w-[140px] items-center justify-center rounded-full shadow-lg lg:h-[209px] lg:w-[209px]"
                  style={{ backgroundColor: member.color + "20", border: `3px solid ${member.color}40` }}
                >
                  <svg
                    aria-hidden="true"
                    width="60"
                    height="60"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={member.color}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <p className="mt-3 text-sm font-medium text-[#3D3D3D] lg:text-lg xl:text-2xl">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>

        <h2 className="mb-8 text-3xl font-medium text-[#3D3D3D] md:text-[40px]">
          Let&apos;s Form Your Crew.
        </h2>
        <Button variant="blue" href="#contact">
          Schedule a Call
        </Button>
      </Container>
    </section>
  );
}
