import Container from "../ui/Container";

const productLinks = [
  "Employee database",
  "Payroll",
  "Absences",
  "Time tracking",
  "Shift planner",
  "Recruiting",
];

const infoLinks = ["FAQ", "Blog", "Support"];

const companyLinks = ["About us", "Careers", "Contact us", "Lift Media"];

export default function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Logo */}
          <div className="lg:col-span-1">
            <div className="flex h-[47px] w-[45.5px] items-center justify-center rounded-lg bg-[#3171DE] text-sm font-bold text-white">
              TS
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-4 text-base font-semibold text-[#0A142F]">Product</h4>
            <ul className="flex flex-col gap-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-[#0A142F]/60 hover:text-[#3171DE] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="mb-4 text-base font-semibold text-[#0A142F]">Information</h4>
            <ul className="flex flex-col gap-3">
              {infoLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-[#0A142F]/60 hover:text-[#3171DE] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-base font-semibold text-[#0A142F]">Company</h4>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-[#0A142F]/60 hover:text-[#3171DE] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <h4 className="mb-4 text-base font-semibold text-[#0A142F]">Subscribe</h4>
            <div className="rounded-[30px] bg-[rgba(32,60,134,0.05)] p-6">
              <p className="mb-4 text-xs text-[#0A142F]/60">
                Subscribe to our newsletter to get the latest updates and news.
              </p>
              <div className="flex items-center gap-2">
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-[50px] border border-[#0A142F]/10 bg-white px-4 py-2 text-sm outline-none focus:border-[#3171DE]"
                />
                <button className="rounded-[50px] bg-[#3171DE] px-4 py-2 text-sm text-white hover:bg-[#2860c2] transition-colors">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-[#0A142F]/[0.06] pt-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex gap-6 text-sm text-[#0A142F]/60">
              <a href="#" className="hover:text-[#3171DE] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#3171DE] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#3171DE] transition-colors">Cookies</a>
            </div>
            <div className="flex gap-4">
              {/* Twitter */}
              <a href="#" aria-label="Twitter" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0A142F]/10 text-[#0A142F]/60 hover:border-[#3171DE] hover:text-[#3171DE] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0A142F]/10 text-[#0A142F]/60 hover:border-[#3171DE] hover:text-[#3171DE] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="#" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0A142F]/10 text-[#0A142F]/60 hover:border-[#3171DE] hover:text-[#3171DE] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
