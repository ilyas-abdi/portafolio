
import PortfolioClient from "@/components/portfolio-client";
import FloatingWhatsApp from "@/components/floating-whatsapp";
import ThemeToggle from "@/components/theme-toggle";
import ContactFormModal from "@/components/contact-form-modal";
import Image from "next/image";

const skills = [
  "React.js",
  "Next.js",
  "Node.js",
  "PHP",
  "Laravel",
  "JavaScript",
  "MySQL",
  "TypeScript",
];

const projects = [
  {
    number: "01",
    title: "Restaurant Management System",
    description: "A system for managing restaurant operations, orders, and day-to-day service.",
    type: "RESTAURANT SYSTEM",
  },
  {
    number: "02",
    title: "Facial Recognition System",
    description: "A face recognition platform built to identify and distinguish between faces.",
    type: "FACE RECOGNITION",
  },
  {
    number: "03",
    title: "Inventory Management System",
    description: "A tool for organizing stock, tracking inventory, and keeping product records up to date.",
    type: "INVENTORY",
  },
  {
    number: "04",
    title: "Hotel Management System",
    description: "A system for coordinating hotel operations and managing guest services.",
    type: "HOTEL MANAGEMENT",
  },
  {
    number: "05",
    title: "Hospital Appointment Platform",
    description: "A platform that helps patients arrange appointments with healthcare providers.",
    type: "HEALTHCARE",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#100D0B] text-[#F1E9DF]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-[#C77B35]/15 bg-[#100D0B]/95 px-4 backdrop-blur-xl sm:px-[7%]">
        <a href="#home" className="text-2xl font-black tracking-tight">
          ILYAS<span className="text-[#C77B35]">.</span>
        </a>

        <div className="hidden items-center gap-5 text-sm text-[#B9A794] lg:gap-8 md:flex">
          <a href="#home" className="transition hover:text-[#E6A15C]">Home</a>
          <a href="#about" className="transition hover:text-[#E6A15C]">About</a>
          <a href="#skills" className="transition hover:text-[#E6A15C]">Skills</a>
          <a href="#projects" className="transition hover:text-[#E6A15C]">Projects</a>
          <a href="#contact" className="transition hover:text-[#E6A15C]">Contact</a>
        </div>

        <ThemeToggle />

        <details className="relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-[#C77B35]/40 text-[#E6A15C] [&::-webkit-details-marker]:hidden" aria-label="Open navigation menu">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <div className="absolute right-0 top-full z-[80] mt-3 grid min-w-44 gap-1 rounded-xl border border-[#C77B35]/30 bg-[#17110D] p-2 text-sm text-[#B9A794] shadow-xl">
            <a href="#home" className="rounded-lg px-3 py-2 hover:bg-[#261B13] hover:text-[#E6A15C]">Home</a>
            <a href="#about" className="rounded-lg px-3 py-2 hover:bg-[#261B13] hover:text-[#E6A15C]">About</a>
            <a href="#skills" className="rounded-lg px-3 py-2 hover:bg-[#261B13] hover:text-[#E6A15C]">Skills</a>
            <a href="#projects" className="rounded-lg px-3 py-2 hover:bg-[#261B13] hover:text-[#E6A15C]">Projects</a>
            <a href="#contact" className="rounded-lg px-3 py-2 hover:bg-[#261B13] hover:text-[#E6A15C]">Contact</a>
          </div>
        </details>

      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative grid min-h-[calc(100svh-5rem)] items-center gap-2 overflow-hidden bg-[radial-gradient(ellipse_at_75%_45%,#8C451B30,transparent_50%)] px-5 py-8 sm:gap-6 sm:px-8 sm:py-10 lg:grid-cols-2 lg:gap-8 lg:px-[7%] lg:py-10"
      >
        <div
          aria-hidden="true"
          className="hero-stars pointer-events-none absolute inset-0 z-0 opacity-60"
        />

        <div className="relative z-10">
          <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-[#C77B35]/40 px-3 py-2.5 text-[9px] tracking-[1.5px] text-[#D6C2A9] sm:mb-9 sm:gap-3 sm:px-4 sm:py-3 sm:text-[10px] sm:tracking-[2px]">
            <span className="h-2 w-2 rounded-full bg-[#C77B35] shadow-[0_0_12px_#C77B35]" />
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="mb-4 text-xs tracking-[4px] text-[#C77B35]">
            HELLO, I'M
          </p>

          <h1 className="text-[clamp(2.75rem,10vw,4rem)] font-extrabold leading-[1.02] tracking-[-2px] lg:text-[68px]">
            Ilyas Abdi
            <br />
            <span className="text-[#C77B35]">Ahmed.</span>
          </h1>

          <h2 className="mt-5 text-xl font-medium text-[#D6C2A9] sm:mt-7 sm:text-3xl">
            Full Stack Developer
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-7 text-[#B9A794] sm:mt-6 sm:leading-8">
            I build modern web applications and digital
            experiences with clean code, creative ideas,
            and powerful technologies.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-[#C77B35] px-4 py-3 text-xs font-bold text-[#100D0B] shadow-[0_0_25px_#C77B3530] transition hover:-translate-y-1 hover:bg-[#E6A15C] sm:px-6 sm:py-4 sm:text-sm"
            >
              Explore My Work ↗
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-[#C77B35]/50 px-4 py-3 text-xs transition hover:bg-[#C77B35]/10 sm:px-6 sm:py-4 sm:text-sm"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 text-[8px] tracking-[1.5px] text-[#A99A8A] sm:mt-16 sm:gap-4 sm:text-[9px] sm:tracking-[2px]">
            <span>BASED IN SOMALIA</span>
            <span className="h-px w-10 bg-[#C77B35]" />
            <span>WEB DEVELOPER</span>
          </div>
        </div>

        {/* YOUR 3D PORTRAIT */}
        <div className="relative z-10">
          <PortfolioClient />
        </div>

      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="grid items-center gap-10 border-t border-[#C77B35]/15 bg-[#100D0B] px-5 py-16 sm:px-8 sm:py-20 md:px-[12%] lg:grid-cols-2 lg:gap-16 lg:py-24"
      >
        <div>
          <p className="mb-5 text-xs tracking-[3px] text-[#C77B35]">
          01 — ABOUT ME
        </p>

        <h2 className="max-w-3xl text-4xl leading-tight tracking-tight sm:text-6xl">
          Turning ideas into{" "}
          <span className="text-[#C77B35]">digital reality.</span>
        </h2>

        <p className="mt-7 max-w-2xl text-sm leading-8 text-[#B9A794]">
          I'm a Full Stack Developer passionate about
          creating modern websites, web applications,
          and digital solutions. I enjoy solving problems
          and transforming ideas into useful products.
        </p>
        </div>

        <div className="relative mx-auto mt-0 w-full max-w-md">
          <div className="absolute -inset-5 rounded-[2rem] bg-[#C77B35]/10 blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[#C77B35]/30 bg-[#1B1510] p-3 shadow-[0_20px_80px_#00000060]">
            <div className="relative h-full overflow-hidden rounded-2xl">
              <Image
                src="/images/ilyas-profile.jpeg"
                alt="Ilyas Abdi Ahmed, Full Stack Developer"
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#100D0B]/95 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="text-xs tracking-[3px] text-[#E6A15C]">DESIGN · CODE · BUILD</p>
                <p className="mt-2 text-xl font-semibold text-[#F1E9DF]">Ideas into digital products.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="border-t border-[#C77B35]/15 bg-[#17110D] px-5 py-16 sm:px-8 sm:py-20 lg:px-[12%] lg:py-28"
      >
        <p className="mb-5 text-xs tracking-[3px] text-[#C77B35]">
          02 — MY EXPERTISE
        </p>

        <h2 className="text-3xl leading-tight sm:text-5xl lg:text-6xl">
          Technologies I work with.
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="group flex min-w-0 items-center gap-2 rounded-xl border border-[#C77B35]/20 bg-[#1B1510] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#C77B35] hover:bg-[#261B13] sm:gap-3 sm:p-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#C77B35] shadow-[0_0_10px_#C77B35]" />
              <span className="text-sm text-[#E4D5C4] transition group-hover:text-[#E6A15C]">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="border-t border-[#C77B35]/15 bg-[#100D0B] px-5 py-16 sm:px-8 sm:py-20 lg:px-[12%] lg:py-28"
      >
        <p className="mb-5 text-xs tracking-[3px] text-[#C77B35]">
          03 — SELECTED WORK
        </p>

        <h2 className="text-3xl leading-tight sm:text-5xl lg:text-6xl">
          Projects & creations.
        </h2>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group min-w-0 rounded-xl border border-[#C77B35]/20 bg-[#1B1510] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C77B35]/70 hover:bg-[#211810] sm:p-7"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 sm:mb-8">
                <span className="text-sm text-[#C77B35]">{project.number}</span>
                <span className="text-[9px] tracking-[2px] text-[#A99A8A]">{project.type}</span>
              </div>
              <h3 className="text-lg font-semibold text-[#F1E9DF]">{project.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#B9A794]">{project.description}</p>
              <div className="mt-7 h-px w-10 bg-[#C77B35] transition-all duration-300 group-hover:w-full" />
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="grid items-center gap-10 border-t border-[#C77B35]/15 bg-[#17110D] px-5 py-16 sm:px-8 sm:py-20 md:px-[12%] lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-28"
      >
        <div>
          <p className="mb-5 text-xs tracking-[3px] text-[#C77B35]">
            04 — GET IN TOUCH
          </p>

          <h2 className="text-4xl leading-tight sm:text-6xl lg:text-7xl">
            Have a project?
            <br />
            <span className="text-[#C77B35]">Let&apos;s build it.</span>
          </h2>

          <ContactFormModal />
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center">
          <div className="absolute inset-5 rounded-full border border-[#C77B35]/20" />
          <div className="absolute inset-12 rounded-full border border-dashed border-[#C77B35]/25" />
          <div className="absolute h-56 w-56 rounded-full bg-[#C77B35]/15 blur-3xl" />
          <div className="relative flex h-40 w-40 items-center justify-center rounded-[2rem] border border-[#C77B35]/40 bg-[#100D0B] text-[#E6A15C] shadow-[0_0_60px_#C77B3525] sm:h-48 sm:w-48">
            <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className="h-20 w-20 sm:h-24 sm:w-24">
              <rect x="14" y="22" width="68" height="52" rx="9" stroke="currentColor" strokeWidth="3" />
              <path d="m17 28 31 24 31-24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m18 68 22-20M78 68 56 48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="absolute -right-3 -top-3 h-5 w-5 rounded-full border-4 border-[#17110D] bg-[#C77B35]" />
          </div>
          <span className="absolute bottom-8 left-2 rounded-full border border-[#C77B35]/25 bg-[#100D0B] px-4 py-2 text-[9px] tracking-[2px] text-[#D6C2A9]">LET&apos;S CONNECT</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-glow relative overflow-hidden border-t border-[#C77B35]/30 bg-[#100D0B] px-5 py-12 text-[#A99A8A] shadow-[0_-12px_50px_#C77B3510] sm:px-8 sm:py-14 lg:px-[7%]">
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="grid gap-10 border-b border-[#C77B35]/20 pb-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr] lg:gap-16">
            <div>
              <a href="#home" className="text-3xl font-black tracking-tight text-[#F1E9DF]">
                ILYAS<span className="text-[#C77B35]">.</span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-7">
                Full Stack Developer building modern web experiences and useful digital products.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#C77B35]/25 px-3 py-2 text-[10px] tracking-[1.5px] text-[#D6C2A9]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C77B35] shadow-[0_0_8px_#C77B35]" />
                BASED IN SOMALIA
              </span>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[2px] text-[#F1E9DF]">EXPLORE</h2>
              <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <a href="#home" className="transition hover:text-[#E6A15C]">Home</a>
                <a href="#about" className="transition hover:text-[#E6A15C]">About</a>
                <a href="#skills" className="transition hover:text-[#E6A15C]">Skills</a>
                <a href="#projects" className="transition hover:text-[#E6A15C]">Projects</a>
                <a href="#contact" className="transition hover:text-[#E6A15C]">Contact</a>
              </nav>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[2px] text-[#F1E9DF]">GET IN TOUCH</h2>
              <div className="mt-4 grid gap-3 text-sm">
                <a href="mailto:ilyaascabdi2015@gmail.com" className="break-all transition hover:text-[#E6A15C]">ilyaascabdi2015@gmail.com</a>
                <a href="https://wa.me/252612334788" target="_blank" rel="noreferrer" className="transition hover:text-[#E6A15C]">WhatsApp <span className="text-[#C77B35]">&#8599;</span></a>
                <a href="https://github.com/ilyas-abdi/portafolio" target="_blank" rel="noreferrer" className="transition hover:text-[#E6A15C]">GitHub <span className="text-[#C77B35]">&#8599;</span></a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
            <p>&#169; 2026 Ilyas Abdi Ahmed. All rights reserved.</p>
            <a href="#home" className="inline-flex items-center gap-2 text-[#D6C2A9] transition hover:text-[#E6A15C]">
              Back to top <span aria-hidden="true" className="text-[#C77B35]">&#8593;</span>
            </a>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />

    </main>
  );
}
